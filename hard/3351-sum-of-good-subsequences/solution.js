/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfGoodSubsequences = function (nums) {
  const MOD = 1000000007;
  let maxV = 0;
  for (const x of nums) maxV = Math.max(maxV, x);
  // cnt[v] = number of good subsequences ending with value v, sm[v] = their element total
  const cnt = new Array(maxV + 2).fill(0);
  const sm = new Array(maxV + 2).fill(0);
  let total = 0;
  for (const x of nums) {
    const lc = x > 0 ? cnt[x - 1] : 0, ls = x > 0 ? sm[x - 1] : 0;
    const c = (1 + lc + cnt[x + 1]) % MOD;
    const s = (ls + sm[x + 1] + x * c) % MOD;
    cnt[x] = (cnt[x] + c) % MOD;
    sm[x] = (sm[x] + s) % MOD;
    total = (total + s) % MOD;
  }
  return total;
};

module.exports = { sumOfGoodSubsequences };
