/**
 * @param {number[]} nums
 * @param {number} sum
 * @return {number}
 */
var minOperations = function (nums, sum) {
  const INF = 1e9;
  let dp = new Array(sum + 1).fill(INF); // dp[s] = fewest operations for a chosen subset summing to s
  dp[0] = 0;
  for (const x of nums) {
    // any sequence is worth (x >> d) << m for some d halvings and m doublings
    const options = new Map();
    for (let base = x, d = 0; base > 0; base >>= 1, d++) {
      for (let v = base, m = 0; v <= sum; v *= 2, m++) {
        if (!options.has(v) || options.get(v) > d + m) options.set(v, d + m);
      }
    }
    const next = dp.slice();
    for (const [v, c] of options) {
      for (let s = sum; s >= v; s--) {
        const cand = dp[s - v] + c;
        if (cand < next[s]) next[s] = cand;
      }
    }
    dp = next;
  }
  return dp[sum] >= INF ? -1 : dp[sum];
};

module.exports = { minOperations };
