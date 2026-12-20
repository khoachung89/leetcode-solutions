/**
 * @param {number[]} nums
 * @return {number}
 */
var countQuadruplets = function (nums) {
  const n = nums.length;
  const dp = new Float64Array(n);
  let ans = 0;
  for (let cur = 0; cur < n; cur++) {
    let smaller = 0;
    const v = nums[cur];
    for (let j = 0; j < cur; j++) {
      if (nums[j] < v) {
        smaller++;
        ans += dp[j];
      } else {
        dp[j] += smaller;
      }
    }
  }
  return ans;
};

module.exports = { countQuadruplets };
