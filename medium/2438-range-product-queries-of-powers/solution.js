/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var productQueries = function (n, queries) {
  const MOD = 1000000007;
  // The powers are n's set bits in increasing order; keep their exponents.
  const prefix = [0];
  for (let b = 0; b < 31; b++) if ((n >> b) & 1) prefix.push(prefix[prefix.length - 1] + b);
  // 2^e mod p for every possible exponent sum (at most 0 + 1 + ... + 30 = 465), by doubling.
  const maxE = prefix[prefix.length - 1];
  const pow2 = new Array(maxE + 1);
  pow2[0] = 1;
  for (let e = 1; e <= maxE; e++) pow2[e] = (pow2[e - 1] * 2) % MOD;
  return queries.map(([l, r]) => pow2[prefix[r + 1] - prefix[l]]);
};

module.exports = { productQueries };
