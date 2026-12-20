const MOD = 1000000007;
const MAX_EXP = 13; // 2^13 = 8192 <= 10^4 < 2^14

// (a * b) % MOD without leaving the exact range of doubles
function mulMod(a, b) {
  return ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
}

/**
 * @param {number[][]} queries
 * @return {number[]}
 */
var waysToFillArray = function (queries) {
  let maxN = 0;
  for (const [n] of queries) maxN = Math.max(maxN, n);
  const rows = maxN + MAX_EXP; // need C(n - 1 + e, e) with e <= MAX_EXP
  // Pascal's triangle, only the first MAX_EXP + 1 columns
  const comb = [];
  for (let i = 0; i < rows; i++) {
    const row = new Array(MAX_EXP + 1).fill(0);
    row[0] = 1;
    for (let j = 1; j <= Math.min(i, MAX_EXP); j++) {
      row[j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD;
    }
    comb.push(row);
  }

  const answer = [];
  for (const [n, k0] of queries) {
    let k = k0;
    let ways = 1;
    for (let p = 2; p * p <= k; p++) {
      let e = 0;
      while (k % p === 0) {
        k /= p;
        e++;
      }
      // stars and bars: spread e copies of p over n slots
      if (e > 0) ways = mulMod(ways, comb[n - 1 + e][e]);
    }
    if (k > 1) ways = mulMod(ways, n); // one leftover prime with exponent 1
    answer.push(ways);
  }
  return answer;
};

module.exports = { waysToFillArray };
