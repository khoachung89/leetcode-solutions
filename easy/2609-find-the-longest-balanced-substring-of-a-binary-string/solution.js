/**
 * @param {string} s
 * @return {number}
 */
var findTheLongestBalancedSubstring = function (s) {
  let best = 0;
  let i = 0;
  const n = s.length;
  while (i < n) {
    let zeros = 0, ones = 0;
    while (i < n && s[i] === "0") { zeros++; i++; }
    while (i < n && s[i] === "1") { ones++; i++; }
    best = Math.max(best, 2 * Math.min(zeros, ones));
  }
  return best;
};

module.exports = { findTheLongestBalancedSubstring };
