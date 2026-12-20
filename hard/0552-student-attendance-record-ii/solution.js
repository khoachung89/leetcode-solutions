/**
 * @param {number} n
 * @return {number}
 */
var checkRecord = function (n) {
  const MOD = 1000000007;
  // dp[a][l]: records so far with a absences in total and l trailing lates.
  let dp = [
    [1, 0, 0],
    [0, 0, 0],
  ];
  for (let i = 0; i < n; i++) {
    const nxt = [
      [0, 0, 0],
      [0, 0, 0],
    ];
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const cur = dp[a][l];
        if (cur === 0) continue;
        nxt[a][0] = (nxt[a][0] + cur) % MOD; // append 'P'
        if (l < 2) nxt[a][l + 1] = (nxt[a][l + 1] + cur) % MOD; // append 'L'
        if (a === 0) nxt[1][0] = (nxt[1][0] + cur) % MOD; // append 'A'
      }
    }
    dp = nxt;
  }
  let total = 0;
  for (const row of dp) for (const v of row) total = (total + v) % MOD;
  return total;
};

module.exports = { checkRecord };
