/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var countSubMultisets = function (nums, l, r) {
  const MOD = 1000000007;
  const cnt = new Map();
  let zeros = 0;
  for (const x of nums) {
    if (x === 0) zeros++;
    else cnt.set(x, (cnt.get(x) || 0) + 1);
  }
  let dp = new Array(r + 1).fill(0); // dp[s] = number of sub-multisets with sum s
  dp[0] = 1;
  for (const [v, c] of cnt) {
    if (v > r) continue;
    const next = new Array(r + 1).fill(0);
    const window = (c + 1) * v;
    for (let s = 0; s <= r; s++) {
      // next[s] = dp[s] + dp[s - v] + ... + dp[s - c*v]
      let val = dp[s];
      if (s >= v) val += next[s - v];
      if (s >= window) val -= dp[s - window];
      next[s] = ((val % MOD) + MOD) % MOD;
    }
    dp = next;
  }
  let total = 0;
  for (let s = l; s <= r; s++) total = (total + dp[s]) % MOD;
  return Number((BigInt(zeros + 1) * BigInt(total)) % BigInt(MOD));
};

module.exports = { countSubMultisets };
