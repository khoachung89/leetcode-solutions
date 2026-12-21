/**
 * @param {number[]} nums
 * @return {number}
 */
function minDeletions(nums) {
  // x XOR y != 0 exactly when x != y: keep one element of each run of equal neighbours
  let deletions = 0;
  for (let i = 1; i < nums.length; i++) if (nums[i] === nums[i - 1]) deletions++;
  return deletions;
}

module.exports = { minDeletions };
