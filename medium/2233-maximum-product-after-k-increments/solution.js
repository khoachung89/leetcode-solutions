/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumProduct = function (nums, k) {
  const MOD = 1000000007n;
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  // Find the longest prefix a[0..m-1] that k increments can lift to a[m-1]:
  // those are the values the greedy "always bump the minimum" will touch.
  let m = 1;
  let prefix = a[0];
  while (m < n && a[m] * (m + 1) - (prefix + a[m]) <= k) {
    prefix += a[m];
    m++;
  }
  // Spread prefix + k as evenly as possible over the first m values.
  const total = prefix + k;
  const base = Math.floor(total / m);
  const extra = total % m;
  const powMod = (b, e) => {
    let r = 1n;
    b %= MOD;
    while (e > 0) {
      if (e & 1) r = (r * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1;
    }
    return r;
  };
  let result = (powMod(BigInt(base), m - extra) * powMod(BigInt(base + 1), extra)) % MOD;
  for (let i = m; i < n; i++) result = (result * BigInt(a[i])) % MOD;
  return Number(result);
};

module.exports = { maximumProduct };
