/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKSubsequencesWithMaxBeauty = function (s, k) {
  const MOD = 1000000007n;
  const freq = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) freq[s.charCodeAt(i) - 97]++;
  const f = freq.filter((v) => v > 0).sort((a, b) => b - a);
  if (k > f.length) return 0;
  const x = f[k - 1]; // smallest frequency that must be used
  let ans = 1n;
  let above = 0;
  for (const v of f) {
    if (v > x) {
      // these letters are always chosen
      ans = (ans * BigInt(v)) % MOD;
      above++;
    }
  }
  const ties = f.filter((v) => v === x).length; // letters whose frequency equals x
  const need = k - above; // how many of the ties we pick
  let comb = 1n;
  for (let i = 0; i < need; i++) comb = (comb * BigInt(ties - i)) / BigInt(i + 1);
  let p = 1n;
  for (let i = 0; i < need; i++) p = (p * BigInt(x)) % MOD;
  return Number((((ans * (comb % MOD)) % MOD) * p) % MOD);
};

module.exports = { countKSubsequencesWithMaxBeauty };
