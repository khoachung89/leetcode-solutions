const MOD = 1000000007n;

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var sumAndMultiply = function (s, queries) {
  const n = s.length;
  const cnt = new Array(n + 1).fill(0); // non-zero digits in s[0..i)
  const val = new Array(n + 1).fill(0n); // those digits concatenated, mod MOD
  const dsum = new Array(n + 1).fill(0); // digit sum of s[0..i)
  const pow10 = new Array(n + 1).fill(1n);
  for (let i = 0; i < n; i++) {
    const d = s.charCodeAt(i) - 48;
    pow10[i + 1] = (pow10[i] * 10n) % MOD;
    dsum[i + 1] = dsum[i] + d;
    if (d !== 0) {
      cnt[i + 1] = cnt[i] + 1;
      val[i + 1] = (val[i] * 10n + BigInt(d)) % MOD;
    } else {
      cnt[i + 1] = cnt[i];
      val[i + 1] = val[i];
    }
  }
  return queries.map(([l, r]) => {
    const k = cnt[r + 1] - cnt[l];
    let x = (val[r + 1] - ((val[l] * pow10[k]) % MOD)) % MOD;
    if (x < 0n) x += MOD;
    return Number((x * BigInt(dsum[r + 1] - dsum[l])) % MOD);
  });
};

module.exports = { sumAndMultiply };
