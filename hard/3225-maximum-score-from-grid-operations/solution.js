/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumScore = function (grid) {
  const n = grid.length;
  const NEG = -1e18;
  // g[p][a]: best score of the columns already closed, when the previous
  // column has black height p and the current column has black height a
  let g = Array.from({ length: n + 1 }, (_, p) => new Array(n + 1).fill(p === 0 ? 0 : NEG));
  const pre = new Array(n + 1).fill(0);
  const pm = new Array(n + 1).fill(NEG);
  const sm = new Array(n + 2).fill(NEG);
  for (let j = 0; j < n; j++) {
    for (let r = 0; r < n; r++) pre[r + 1] = pre[r] + grid[r][j];
    const ng = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(NEG));
    for (let a = 0; a <= n; a++) {
      // column j has height a; it scores rows a .. max(p, b) - 1
      let best = NEG;
      for (let p = 0; p <= n; p++) {
        best = Math.max(best, g[p][a]);
        pm[p] = best; // max over p' <= p
      }
      sm[n + 1] = NEG;
      for (let p = n; p >= 0; p--) {
        sm[p] = Math.max(sm[p + 1], g[p][a] + Math.max(0, pre[p] - pre[a]));
      }
      for (let b = 0; b <= n; b++) {
        ng[a][b] = Math.max(pm[b] + Math.max(0, pre[b] - pre[a]), sm[b + 1]);
      }
    }
    g = ng;
  }
  // no column after the last one: its right neighbour has height 0
  let ans = 0;
  for (let a = 0; a <= n; a++) ans = Math.max(ans, g[a][0]);
  return ans;
};

module.exports = { maximumScore };
