/**
 * @param {number[]} nums
 * @return {number}
 */
var countStableSubarrays = function (nums) {
  const n = nums.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  // sum(nums[l+1..r-1]) = pre[r] - pre[l+1]; it must equal nums[l] == nums[r]
  const seen = new Map();
  let count = 0;
  for (let r = 2; r < n; r++) {
    const l = r - 2;
    const key = nums[l] + "," + (pre[l + 1] + nums[l]);
    seen.set(key, (seen.get(key) || 0) + 1);
    count += seen.get(nums[r] + "," + pre[r]) || 0;
  }
  return count;
};

module.exports = { countStableSubarrays };
