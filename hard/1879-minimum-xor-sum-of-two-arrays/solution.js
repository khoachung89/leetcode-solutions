/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minimumXORSum = function (nums1, nums2) {
  const n = nums1.length;
  const full = 1 << n;
  // dp[mask]: best sum pairing nums1[0..k-1] with the nums2 indexes in mask, k = popcount(mask)
  const dp = new Array(full).fill(Infinity);
  dp[0] = 0;
  for (let mask = 0; mask < full; mask++) {
    if (dp[mask] === Infinity) continue;
    let i = 0;
    for (let m = mask; m; m &= m - 1) i++;
    if (i === n) continue;
    for (let j = 0; j < n; j++) {
      if (mask & (1 << j)) continue;
      const nxt = mask | (1 << j);
      const cand = dp[mask] + (nums1[i] ^ nums2[j]);
      if (cand < dp[nxt]) dp[nxt] = cand;
    }
  }
  return dp[full - 1];
};

module.exports = { minimumXORSum };
