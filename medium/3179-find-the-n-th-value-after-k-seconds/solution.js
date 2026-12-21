/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var valueAfterKSeconds = function (n, k) {
  const MOD = 1000000007;
  const a = new Array(n).fill(1);
  for (let t = 0; t < k; t++) {
    // one second = one prefix-sum pass
    for (let i = 1; i < n; i++) a[i] = (a[i] + a[i - 1]) % MOD;
  }
  return a[n - 1];
};

module.exports = { valueAfterKSeconds };
