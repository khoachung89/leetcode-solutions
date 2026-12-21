/**
 * @param {number[][]} mat
 * @return {number}
 */
var countCoprime = function (mat) {
  const MOD = 1000000007;
  let top = 1;
  for (const row of mat) for (const x of row) top = Math.max(top, x);
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  // dp[g] = ways to pick from the rows so far with gcd g (dp[0] = nothing picked)
  let dp = new Array(top + 1).fill(0);
  dp[0] = 1;
  for (const row of mat) {
    const cnt = new Array(top + 1).fill(0);
    for (const x of row) cnt[x]++;
    const ndp = new Array(top + 1).fill(0);
    for (let g = 0; g <= top; g++) {
      if (dp[g] === 0) continue;
      for (let x = 1; x <= top; x++) {
        if (cnt[x] === 0) continue;
        const ng = gcd(g, x);
        ndp[ng] = (ndp[ng] + dp[g] * cnt[x]) % MOD;
      }
    }
    dp = ndp;
  }
  return dp[1];
};

module.exports = { countCoprime };
