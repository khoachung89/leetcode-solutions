/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[][]}
 */
var divideArray = function (nums, k) {
  const sorted = [...nums].sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < sorted.length; i += 3) {
    // the tightest possible triple for sorted[i] is already too wide
    if (sorted[i + 2] - sorted[i] > k) return [];
    result.push(sorted.slice(i, i + 3));
  }
  return result;
};

module.exports = { divideArray };
