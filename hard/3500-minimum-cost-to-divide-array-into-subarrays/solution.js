/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, cost, k) {
  const n = nums.length;
  const pn = new Array(n + 1).fill(0); // prefix sums of nums
  const pc = new Array(n + 1).fill(0); // prefix sums of cost
  for (let i = 0; i < n; i++) {
    pn[i + 1] = pn[i] + nums[i];
    pc[i + 1] = pc[i] + cost[i];
  }
  // k * (index of a subarray) * (its cost) summed over all subarrays equals
  // k * (sum over each subarray start l of cost[l..n-1]), so the index disappears
  const dp = new Array(n + 1).fill(Infinity); // dp[r] = best cost to split the first r elements
  dp[0] = 0;
  for (let r = 1; r <= n; r++) {
    let best = Infinity;
    for (let l = 0; l < r; l++) {
      const cand = dp[l] + pn[r] * (pc[r] - pc[l]) + k * (pc[n] - pc[l]);
      if (cand < best) best = cand;
    }
    dp[r] = best;
  }
  return dp[n];
};

module.exports = { minimumCost };
