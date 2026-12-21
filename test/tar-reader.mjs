// A reader of the TAR archives the tool writes, for the tests: Map of path -> Buffer in the order of the entries. It checks the header checksums and the end.
import assert from 'node:assert/strict';

export function readTar(bytes) {
  const buf = Buffer.from(bytes);
  assert.equal(buf.length % 512, 0, 'an archive is made of 512 byte blocks');
  const text = (at, len) => buf.subarray(at, at + len).toString('utf8').replace(/\0[\s\S]*$/, '');
  const out = new Map();
  let at = 0, paxPath = null;
  while (at + 512 <= buf.length && buf[at] !== 0) {
    let sum = 0;
    for (let i = 0; i < 512; i++) sum += i >= 148 && i < 156 ? 32 : buf[at + i];
    assert.equal(sum, parseInt(text(at + 148, 8), 8), `checksum of the header at ${at}`);
    assert.equal(text(at + 257, 6), 'ustar');
    const size = parseInt(text(at + 124, 12), 8), type = String.fromCharCode(buf[at + 156]);
    const data = buf.subarray(at + 512, at + 512 + size);
    if (type === 'x') paxPath = /^\d+ path=([\s\S]*)\n$/.exec(data.toString('utf8'))[1];
    else {
      const name = paxPath ?? text(at, 100);
      assert.ok(!out.has(name), `${name} twice`);
      out.set(name, data);
      paxPath = null;
    }
    at += 512 + Math.ceil(size / 512) * 512;
  }
  assert.ok(buf.length - at >= 1024 && buf.subarray(at).every((b) => b === 0), 'two zero blocks end the archive');
  return out;
}
