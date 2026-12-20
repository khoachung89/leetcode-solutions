/**
 * @param {string[]} pizza
 * @param {number} k
 * @return {number}
 */
var ways = function (pizza, k) {
  const MOD = 1000000007;
  const rows = pizza.length;
  const cols = pizza[0].length;
  // apples[r][c]: apples in the piece that keeps rows r.. and columns c..
  const apples = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let r = rows - 1; r >= 0; r--) {
    for (let c = cols - 1; c >= 0; c--) {
      apples[r][c] =
        (pizza[r][c] === "A" ? 1 : 0) + apples[r + 1][c] + apples[r][c + 1] - apples[r + 1][c + 1];
    }
  }
  // dp[r][c]: ways to cut the piece (r, c) into the current number of pieces.
  let dp = apples.map((row) => row.map((a) => (a > 0 ? 1 : 0)));
  for (let pieces = 2; pieces <= k; pieces++) {
    const nxt = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let total = 0;
        // Horizontal cut: give away rows r..nr-1, which must hold an apple.
        for (let nr = r + 1; nr < rows; nr++) {
          if (apples[r][c] - apples[nr][c] > 0) total = (total + dp[nr][c]) % MOD;
        }
        // Vertical cut: give away columns c..nc-1.
        for (let nc = c + 1; nc < cols; nc++) {
          if (apples[r][c] - apples[r][nc] > 0) total = (total + dp[r][nc]) % MOD;
        }
        nxt[r][c] = total;
      }
    }
    dp = nxt;
  }
  return dp[0][0];
};

module.exports = { ways };
