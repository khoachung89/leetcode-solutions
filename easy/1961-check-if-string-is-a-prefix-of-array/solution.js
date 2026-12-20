/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function (s, words) {
  let pos = 0;
  for (const w of words) {
    // the next word must match s exactly at pos
    if (!s.startsWith(w, pos)) return false;
    pos += w.length;
    if (pos === s.length) return true;
  }
  return false;
};

module.exports = { isPrefixString };
