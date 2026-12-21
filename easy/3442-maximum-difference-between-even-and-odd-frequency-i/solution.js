/**
 * @param {string} s
 * @return {number}
 */
var maxDifference = function (s) {
  const freq = new Array(26).fill(0);
  for (const ch of s) freq[ch.charCodeAt(0) - 97]++;
  let maxOdd = 0, minEven = Infinity;
  for (const v of freq) {
    if (v % 2 === 1) maxOdd = Math.max(maxOdd, v);
    else if (v > 0) minEven = Math.min(minEven, v);
  }
  return maxOdd - minEven;
};

module.exports = { maxDifference };
