/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDeletions = function (nums) {
  const n = nums.length;
  let a = 0;
  let b = 0;
  for (let k = 1; k < n; k++) {
    if (nums[k] < nums[a]) a = k;
    if (nums[k] > nums[b]) b = k;
  }
  const i = Math.min(a, b);
  const j = Math.max(a, b);
  // Both from the front, both from the back, or one from each side.
  return Math.min(j + 1, n - i, i + 1 + (n - j));
};

module.exports = { minimumDeletions };
