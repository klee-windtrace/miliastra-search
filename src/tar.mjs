// A writer of TAR archives (POSIX ustar) of plain files. A path that is not ASCII or does not fit the 100 bytes of the name field gets a PAX extended header,
// which holds it as UTF-8, so every extractor reads the same name. There are no directory entries: extractors create the folders of a path.

const BLOCK = 512;
const NAME_SIZE = 100;
const enc = new TextEncoder();

const blocksOf = (size) => Math.ceil(size / BLOCK) * BLOCK;
const octal = (n, width) => n.toString(8).padStart(width - 1, '0') + '\0';

function header(name, size, mtime, type) {
  const h = new Uint8Array(BLOCK);
  const put = (at, text) => h.set(enc.encode(text), at);
  put(0, name);
  put(100, octal(0o644, 8));
  put(108, octal(0, 8)); // uid
  put(116, octal(0, 8)); // gid
  put(124, octal(size, 12));
  put(136, octal(mtime, 12));
  put(148, ' '.repeat(8)); // the checksum counts its own field as spaces
  put(156, type);
  put(257, 'ustar\x0000');
  put(148, h.reduce((sum, b) => sum + b, 0).toString(8).padStart(6, '0') + '\0 ');
  return h;
}

/** A PAX record `LENGTH key=value\n`, where LENGTH is the size in bytes of the whole record, its own digits included. */
function paxRecord(key, value) {
  const rest = enc.encode(` ${key}=${value}\n`).length;
  let length = rest;
  while (length !== rest + String(length).length) length = rest + String(length).length;
  return `${length} ${key}=${value}\n`;
}

/** The TAR archive of `files` ([{ path, data: Uint8Array }], paths with "/" and no leading one) as bytes. `mtime` is in seconds since 1970. */
export function makeTar(files, { mtime = 0 } = {}) {
  const parts = [];
  const entry = (name, data, type) => parts.push({ head: header(name, data.length, mtime, type), data });
  for (const { path, data } of files) {
    const plain = path.replace(/[^\x20-\x7e]/g, '_').slice(0, NAME_SIZE); // what an extractor without PAX support would see
    if (plain !== path) entry(`PaxHeader/${plain}`.slice(0, NAME_SIZE), enc.encode(paxRecord('path', path)), 'x');
    entry(plain, data, '0');
  }
  const out = new Uint8Array(parts.reduce((n, p) => n + BLOCK + blocksOf(p.data.length), 2 * BLOCK)); // two zero blocks end the archive
  let at = 0;
  for (const { head, data } of parts) {
    out.set(head, at);
    out.set(data, at + BLOCK);
    at += BLOCK + blocksOf(data.length);
  }
  return out;
}
