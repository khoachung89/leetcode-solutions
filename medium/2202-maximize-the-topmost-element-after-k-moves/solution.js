/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumTop = function (nums, k) {
  const n = nums.length;
  if (n === 1 && k % 2 === 1) return -1; // the pile is empty after an odd number of moves
  let best = -1;
  // Remove k - 1 elements, then put back the largest of them.
  for (let i = 0; i < Math.min(k - 1, n); i++) best = Math.max(best, nums[i]);
  // Or remove exactly k elements so nums[k] becomes the top.
  if (k < n) best = Math.max(best, nums[k]);
  return best;
};

module.exports = { maximumTop };
