/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function (chars) {
  let write = 0; // next position to write the compressed form
  let read = 0;
  const n = chars.length;
  while (read < n) {
    const ch = chars[read];
    const start = read;
    while (read < n && chars[read] === ch) read++;
    chars[write++] = ch;
    const run = read - start;
    if (run > 1) {
      for (const d of String(run)) chars[write++] = d; // the count never outruns the reader
    }
  }
  return write;
};

module.exports = { compress };
