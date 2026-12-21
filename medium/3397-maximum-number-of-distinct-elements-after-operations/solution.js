/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxDistinctElements = function (nums, k) {
  const sorted = [...nums].sort((a, b) => a - b);
  let count = 0, last = -Infinity; // largest value used so far
  for (const x of sorted) {
    const candidate = Math.max(last + 1, x - k);
    if (candidate <= x + k) {
      count++;
      last = candidate;
    }
  }
  return count;
};

module.exports = { maxDistinctElements };
