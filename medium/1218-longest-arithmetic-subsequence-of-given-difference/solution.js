/**
 * @param {number[]} arr
 * @param {number} difference
 * @return {number}
 */
var longestSubsequence = function (arr, difference) {
  const bestEnd = new Map(); // value -> longest valid subsequence ending with that value
  let best = 0;
  for (const x of arr) {
    const length = (bestEnd.get(x - difference) || 0) + 1;
    bestEnd.set(x, length);
    if (length > best) best = length;
  }
  return best;
};

module.exports = { longestSubsequence };
