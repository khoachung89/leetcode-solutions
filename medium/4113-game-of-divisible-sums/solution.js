/**
 * @param {number[]} nums
 * @return {number}
 */
var maxDifference = function (nums) {
  const n = nums.length;
  let d1 = 0, d2 = 0; // dp[i + 1], dp[i + 2]
  for (let i = n - 1; i >= 0; i--) {
    const s = nums[i];
    let best = s % 3 === 0 ? s - d1 : s + d1;
    if (i + 1 < n) {
      const s2 = s + nums[i + 1];
      best = Math.max(best, s2 % 3 === 0 ? s2 - d2 : s2 + d2);
    }
    d2 = d1;
    d1 = best;
  }
  return d1;
};

module.exports = { maxDifference };
