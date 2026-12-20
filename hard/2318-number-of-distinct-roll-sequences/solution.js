/**
 * @param {number} n
 * @return {number}
 */
var distinctSequences = function (n) {
  const MOD = 1000000007;
  if (n === 1) return 6;
  const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
  // ok[a][b]: faces a and b (0-based) may stand next to each other
  const ok = [];
  for (let a = 0; a < 6; a++) {
    ok.push([]);
    for (let b = 0; b < 6; b++) ok[a].push(a !== b && gcd(a + 1, b + 1) === 1);
  }
  // dp[a][b] = sequences whose last two rolls are a, b
  let dp = ok.map((row) => row.map((v) => (v ? 1 : 0)));
  for (let step = 0; step < n - 2; step++) {
    const nxt = Array.from({ length: 6 }, () => new Array(6).fill(0));
    for (let a = 0; a < 6; a++) {
      for (let b = 0; b < 6; b++) {
        const cur = dp[a][b];
        if (cur === 0) continue;
        for (let c = 0; c < 6; c++) {
          // c must fit next to b and differ from the roll two steps back
          if (ok[b][c] && c !== a) nxt[b][c] = (nxt[b][c] + cur) % MOD;
        }
      }
    }
    dp = nxt;
  }
  let total = 0;
  for (const row of dp) for (const v of row) total = (total + v) % MOD;
  return total;
};

module.exports = { distinctSequences };
