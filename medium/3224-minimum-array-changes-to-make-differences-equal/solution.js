/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minChanges = function (nums, k) {
  const n = nums.length;
  const diff = new Array(k + 2).fill(0); // diff[x] changes the cost of target difference x onwards
  for (let i = 0; i < n / 2; i++) {
    const a = Math.min(nums[i], nums[n - 1 - i]);
    const b = Math.max(nums[i], nums[n - 1 - i]);
    const d = b - a;
    const reach = Math.max(b, k - a); // largest difference one change can create
    diff[0] += 1;
    diff[reach + 1] += 1;
    diff[d] -= 1;
    diff[d + 1] += 1;
  }
  let best = n, cur = 0;
  for (let x = 0; x <= k; x++) {
    cur += diff[x];
    best = Math.min(best, cur);
  }
  return best;
};

module.exports = { minChanges };
