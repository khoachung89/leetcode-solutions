/**
 * @param {number[]} nums
 * @return {number}
 */
var findValueOfPartition = function (nums) {
  const sorted = nums.slice().sort((a, b) => a - b);
  let best = Infinity;
  for (let i = 0; i + 1 < sorted.length; i++) best = Math.min(best, sorted[i + 1] - sorted[i]);
  return best;
};

module.exports = { findValueOfPartition };
