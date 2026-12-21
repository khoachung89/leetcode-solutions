/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} x
 * @return {number}
 */
var minimumTime = function (nums1, nums2, x) {
  const n = nums1.length;
  const order = [...nums1.keys()].sort((p, q) => nums2[p] - nums2[q]); // slow growers first
  // dp[j] = largest total removed by resetting j chosen items, at seconds 1..j.
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    const a = nums1[order[i - 1]];
    const b = nums2[order[i - 1]];
    for (let j = i; j >= 1; j--) {
      // Among the chosen items, the j-th reset (at second j) goes to the fastest grower so far.
      dp[j] = Math.max(dp[j], dp[j - 1] + a + b * j);
    }
  }
  let s1 = 0;
  let s2 = 0;
  for (let i = 0; i < n; i++) {
    s1 += nums1[i];
    s2 += nums2[i];
  }
  for (let t = 0; t <= n; t++) {
    if (s1 + s2 * t - dp[t] <= x) return t;
  }
  return -1;
};

module.exports = { minimumTime };
