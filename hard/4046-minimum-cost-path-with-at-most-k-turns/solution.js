/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var minCost = function (grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  if (m === 1 && n === 1) return grid[0][0];
  const INF = Number.MAX_SAFE_INTEGER;
  const cells = m * n;
  const flat = grid.flat();
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  // arrive[d][c] = cheapest cost to stand on c after a move in direction d
  const arrive = Array.from({ length: 4 }, () => new Array(cells).fill(INF));
  // ready[d][c] = cheapest cost to leave c in direction d
  let ready = Array.from({ length: 4 }, () => new Array(cells).fill(INF));
  for (let d = 0; d < 4; d++) ready[d][0] = flat[0];
  for (let layer = 0; layer <= k; layer++) {
    if (layer > 0) {
      // one more turn: leave c in any direction other than the one we arrived with
      ready = Array.from({ length: 4 }, () => new Array(cells));
      for (let c = 0; c < cells; c++) {
        for (let d = 0; d < 4; d++) {
          let best = INF;
          for (let e = 0; e < 4; e++) if (e !== d && arrive[e][c] < best) best = arrive[e][c];
          ready[d][c] = best;
        }
      }
    }
    for (let d = 0; d < 4; d++) {
      const [dr, dc] = dirs[d];
      const arr = arrive[d];
      const rd = ready[d];
      // sweep straight lines in direction d
      const outer = dr === 0 ? m : n;
      const inner = dr === 0 ? n : m;
      for (let a = 0; a < outer; a++) {
        let run = INF;
        for (let b0 = 0; b0 < inner; b0++) {
          const b = (dr === 0 ? dc : dr) > 0 ? b0 : inner - 1 - b0;
          const c = dr === 0 ? a * n + b : b * n + a;
          if (run < INF && run + flat[c] < arr[c]) arr[c] = run + flat[c];
          run = Math.min(arr[c], rd[c]);
        }
      }
    }
  }
  let best = INF;
  for (let d = 0; d < 4; d++) best = Math.min(best, arrive[d][cells - 1]);
  return best === INF ? -1 : best;
};

module.exports = { minCost };
