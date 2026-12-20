/**
 * @param {string} s
 * @param {number[]} spaces
 * @return {string}
 */
var addSpaces = function (s, spaces) {
  const parts = [];
  let prev = 0;
  for (const idx of spaces) {
    // spaces is strictly increasing
    parts.push(s.slice(prev, idx));
    prev = idx;
  }
  parts.push(s.slice(prev));
  return parts.join(" ");
};

module.exports = { addSpaces };
