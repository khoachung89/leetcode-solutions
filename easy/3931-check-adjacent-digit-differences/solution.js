/**
 * @param {string} s
 * @return {boolean}
 */
var isAdjacentDiffAtMostTwo = function (s) {
  for (let i = 0; i + 1 < s.length; i++) {
    if (Math.abs(s.charCodeAt(i) - s.charCodeAt(i + 1)) > 2) return false;
  }
  return true;
};

module.exports = { isAdjacentDiffAtMostTwo };
