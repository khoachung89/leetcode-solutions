/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
var findLUSlength = function (a, b) {
  // Equal strings share every subsequence; otherwise the longer string
  // (either one if lengths tie) is not a subsequence of the other.
  return a === b ? -1 : Math.max(a.length, b.length);
};

module.exports = { findLUSlength };
