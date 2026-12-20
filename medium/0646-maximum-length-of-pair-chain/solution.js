/**
 * @param {number[][]} pairs
 * @return {number}
 */
var findLongestChain = function (pairs) {
  const sorted = [...pairs].sort((a, b) => a[1] - b[1]); // earliest finish first
  let count = 0;
  let lastEnd = -Infinity; // right end of the last pair in the chain
  for (const [left, right] of sorted) {
    if (left > lastEnd) {
      count++;
      lastEnd = right;
    }
  }
  return count;
};

module.exports = { findLongestChain };
