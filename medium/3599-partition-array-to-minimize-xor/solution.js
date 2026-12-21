/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minXor = function (nums, k) {
  const n = nums.length;
  const px = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) px[i + 1] = px[i] ^ nums[i];
  // dp[i]: best largest XOR when nums[0..i-1] is cut into the current number of parts
  let dp = new Array(n + 1).fill(Infinity);
  for (let i = 1; i <= n; i++) dp[i] = px[i];
  for (let parts = 2; parts <= k; parts++) {
    const ndp = new Array(n + 1).fill(Infinity);
    for (let i = parts; i <= n; i++) {
      let best = Infinity;
      for (let p = parts - 1; p < i; p++) {
        const cand = Math.max(dp[p], px[i] ^ px[p]);
        if (cand < best) best = cand;
      }
      ndp[i] = best;
    }
    dp = ndp;
  }
  return dp[n];
};

module.exports = { minXor };
