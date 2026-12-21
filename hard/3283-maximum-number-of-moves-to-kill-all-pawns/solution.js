/**
 * @param {number} kx
 * @param {number} ky
 * @param {number[][]} positions
 * @return {number}
 */
var maxMoves = function (kx, ky, positions) {
  const n = positions.length;
  const points = [...positions, [kx, ky]]; // index n is the knight's start
  const MOVES = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];

  // knight distances between every pair of points, one BFS per point
  const dist = [];
  const d = new Int32Array(2500);
  const queue = new Int32Array(2500);
  for (const [sx, sy] of points) {
    d.fill(-1);
    d[sx * 50 + sy] = 0;
    let head = 0;
    let tail = 0;
    queue[tail++] = sx * 50 + sy;
    while (head < tail) {
      const cell = queue[head++];
      const x = Math.floor(cell / 50);
      const y = cell % 50;
      for (const [dx, dy] of MOVES) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < 50 && ny >= 0 && ny < 50 && d[nx * 50 + ny] < 0) {
          d[nx * 50 + ny] = d[cell] + 1;
          queue[tail++] = nx * 50 + ny;
        }
      }
    }
    dist.push(points.map(([tx, ty]) => d[tx * 50 + ty]));
  }

  // dp[mask * (n + 1) + i]: total moves still to come when the pawns in mask remain
  // and the knight stands on point i; Alice moves when an even number were taken
  const full = (1 << n) - 1;
  const W = n + 1;
  const dp = new Int32Array((full + 1) * W);
  for (let mask = 1; mask <= full; mask++) {
    let alive = 0;
    for (let j = 0; j < n; j++) if ((mask >> j) & 1) alive++;
    const alice = (n - alive) % 2 === 0;
    for (let i = 0; i <= n; i++) {
      if (i < n && (mask >> i) & 1) continue; // the knight cannot stand on a live pawn
      let best = alice ? 0 : Infinity;
      for (let j = 0; j < n; j++) {
        if (!((mask >> j) & 1)) continue;
        const v = dist[i][j] + dp[(mask ^ (1 << j)) * W + j];
        if (alice ? v > best : v < best) best = v;
      }
      dp[mask * W + i] = best;
    }
  }
  return dp[full * W + n];
};

module.exports = { maxMoves };
