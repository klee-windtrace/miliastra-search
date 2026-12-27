// Names as JavaScript identifiers: the way the pseudocode writes functions and pins, and build-db lists them.

const RESERVED = new Set(['await', 'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete', 'do', 'else', 'enum', 'export', 'extends', 'false', 'finally', 'for', 'function', 'if', 'import', 'in', 'instanceof', 'new', 'null', 'return', 'super', 'switch', 'this', 'throw', 'true', 'try', 'typeof', 'var', 'void', 'while', 'with', 'yield', 'let', 'static', 'async', 'of']);

/**
 * A name as a JavaScript identifier: runs of characters an identifier cannot hold become one underscore, a leading digit gets an underscore in front,
 * and the name of a reserved word does too. '' when nothing is left.
 */
export function ident(text) {
  let t = String(text ?? '').replace(/[^\p{ID_Continue}$]+/gu, '_').replace(/^_+|_+$/g, '');
  if (!t) return '';
  if (!/^[\p{ID_Start}$_]/u.test(t) || RESERVED.has(t)) t = '_' + t;
  return t;
}
