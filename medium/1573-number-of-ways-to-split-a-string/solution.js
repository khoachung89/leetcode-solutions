/**
 * @param {string} s
 * @return {number}
 */
var numWays = function (s) {
  const MOD = 1000000007;
  const n = s.length;
  const ones = [];
  for (let i = 0; i < n; i++) if (s[i] === "1") ones.push(i);
  const total = ones.length;
  // choose 2 of the n - 1 gaps between characters
  if (total === 0) return ((n - 1) * (n - 2) / 2) % MOD;
  if (total % 3 !== 0) return 0;
  const k = total / 3;
  // the first cut lies between the k-th and (k+1)-th one, the second between the 2k-th and (2k+1)-th
  const first = ones[k] - ones[k - 1];
  const second = ones[2 * k] - ones[2 * k - 1];
  return (first * second) % MOD;
};

module.exports = { numWays };
