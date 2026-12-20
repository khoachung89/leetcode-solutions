/**
 * @param {number[]} nums
 * @return {boolean}
 */
var checkPossibility = function (nums) {
  let changed = false;
  let prev = nums[0]; // value of the previous element after any fix
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] >= prev) {
      prev = nums[i];
      continue;
    }
    // Drop at i: one change is allowed.
    if (changed) return false;
    changed = true;
    // Prefer lowering nums[i-1] to nums[i] when nums[i-2] <= nums[i];
    // otherwise raise nums[i] to prev, so prev stays as is.
    if (i < 2 || nums[i - 2] <= nums[i]) prev = nums[i];
  }
  return true;
};

module.exports = { checkPossibility };
