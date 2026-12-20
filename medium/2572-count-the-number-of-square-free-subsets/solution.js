const MOD = 1000000007n;
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

// Bitmask of x's prime factors, or -1 if x has a squared prime factor.
function primeMask(x) {
  let m = 0;
  for (let b = 0; b < PRIMES.length; b++) {
    const p = PRIMES[b];
    if (x % (p * p) === 0) return -1;
    if (x % p === 0) m |= 1 << b;
  }
  return m;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var squareFreeSubsets = function (nums) {
  const count = new Array(31).fill(0);
  for (const x of nums) count[x]++;
  const size = 1 << PRIMES.length;
  const dp = new Array(size).fill(0n);
  dp[0] = 1n; // empty choice among the values 2..30
  for (let x = 2; x <= 30; x++) {
    if (count[x] === 0) continue;
    const m = primeMask(x);
    if (m < 0) continue;
    const c = BigInt(count[x]);
    // at most one copy of x can be taken; go downwards so each x is used once
    for (let s = size - 1; s >= 0; s--) {
      if ((s & m) === m && dp[s ^ m] !== 0n) dp[s] = (dp[s] + dp[s ^ m] * c) % MOD;
    }
  }
  let total = 0n;
  for (const v of dp) total += v;
  total %= MOD;
  // every subset of the ones can be added freely
  for (let k = 0; k < count[1]; k++) total = (total * 2n) % MOD;
  return Number((total - 1n + MOD) % MOD); // drop the empty subset
};

module.exports = { squareFreeSubsets };
