/**
 * @param {number} n
 * @param {number} k
 * @param {number} row
 * @param {number} column
 * @return {number}
 */
var knightProbability = function (n, k, row, column) {
  const moves = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  // prob[r][c]: chance that the knight is on (r, c) after the moves made so far
  let prob = Array.from({ length: n }, () => new Array(n).fill(0));
  prob[row][column] = 1;
  for (let step = 0; step < k; step++) {
    const nxt = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const p = prob[r][c];
        if (p === 0) continue;
        const share = p / 8; // each of the 8 moves is equally likely
        for (const [dr, dc] of moves) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n) nxt[nr][nc] += share; // off-board moves are lost
        }
      }
    }
    prob = nxt;
  }
  let total = 0;
  for (const line of prob) for (const p of line) total += p;
  return total;
};

module.exports = { knightProbability };
