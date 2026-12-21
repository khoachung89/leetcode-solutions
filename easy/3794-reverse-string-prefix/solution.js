/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reversePrefix = function (s, k) {
  const chars = s.split("");
  // swap from both ends of the prefix toward the middle
  for (let i = 0, j = k - 1; i < j; i++, j--) {
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
};

module.exports = { reversePrefix };
