/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reverseStr = function (s, k) {
  const chars = s.split("");
  // Every block of 2k starts with k characters to reverse (fewer at the end).
  for (let start = 0; start < chars.length; start += 2 * k) {
    let i = start;
    let j = Math.min(start + k, chars.length) - 1;
    while (i < j) {
      [chars[i], chars[j]] = [chars[j], chars[i]];
      i++;
      j--;
    }
  }
  return chars.join("");
};

module.exports = { reverseStr };
