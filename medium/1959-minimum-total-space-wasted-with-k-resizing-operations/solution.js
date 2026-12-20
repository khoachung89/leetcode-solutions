/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minSpaceWastedKResizing = function (nums, k) {
  const n = nums.length;
  const segs = k + 1; // k resizes split the timeline into at most k + 1 blocks
  // dp[i][s]: least waste for the first i moments using exactly s blocks
  const dp = Array.from({ length: n + 1 }, () => new Array(segs + 1).fill(Infinity));
  dp[0][0] = 0;
  for (let i = 1; i <= n; i++) {
    let mx = 0;
    let total = 0;
    for (let l = i - 1; l >= 0; l--) {
      // last block is nums[l..i-1]
      mx = Math.max(mx, nums[l]);
      total += nums[l];
      const cost = mx * (i - l) - total;
      const prev = dp[l];
      const row = dp[i];
      for (let s = 1; s <= segs; s++) {
        if (prev[s - 1] + cost < row[s]) row[s] = prev[s - 1] + cost;
      }
    }
  }
  return Math.min(...dp[n].slice(1));
};

module.exports = { minSpaceWastedKResizing };
