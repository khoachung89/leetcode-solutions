/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfGoodSubsets = function (nums) {
  const MOD = 1000000007n;
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  const cnt = new Array(31).fill(0);
  for (const x of nums) cnt[x]++;

  // dp[mask] = ways to pick distinct values (> 1) whose product uses exactly the primes in mask
  const dp = new Array(1 << 10).fill(0n);
  dp[0] = 1n;
  for (let x = 2; x <= 30; x++) {
    if (cnt[x] === 0) continue;
    let mask = 0, v = x, ok = true;
    for (let i = 0; i < primes.length; i++) {
      const p = primes[i];
      if (v % p === 0) {
        v /= p;
        if (v % p === 0) { ok = false; break; } // x has a squared prime factor
        mask |= 1 << i;
      }
    }
    if (!ok) continue;
    const c = BigInt(cnt[x]);
    // go downwards so each value is used at most once
    for (let s = (1 << 10) - 1; s >= 0; s--) {
      if ((s & mask) === 0 && dp[s] !== 0n) dp[s | mask] = (dp[s | mask] + dp[s] * c) % MOD;
    }
  }

  let total = 0n;
  for (let s = 1; s < 1 << 10; s++) total = (total + dp[s]) % MOD;
  // every subset of the 1s can be added to a good subset
  for (let i = 0; i < cnt[1]; i++) total = (total * 2n) % MOD;
  return Number(total);
};

module.exports = { numberOfGoodSubsets };
