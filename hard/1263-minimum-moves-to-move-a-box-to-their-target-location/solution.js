/**
 * @param {character[][]} grid
 * @return {number}
 */
var minPushBox = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const cells = m * n;
  let player = 0;
  let box = 0;
  let target = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === "S") player = r * n + c;
      else if (grid[r][c] === "B") box = r * n + c;
      else if (grid[r][c] === "T") target = r * n + c;
    }
  }
  const free = (r, c) => r >= 0 && r < m && c >= 0 && c < n && grid[r][c] !== "#";
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // A state is (box cell, player cell), encoded as box * cells + player.
  // Walking costs 0 pushes and pushing costs 1, so we run a BFS layer by layer:
  // `layer` holds the states reachable with `pushes` pushes and grows while the
  // player walks; pushes go into the next layer.
  const seen = new Uint8Array(cells * cells);
  let layer = [box * cells + player];
  let pushes = 0;
  while (layer.length > 0) {
    const nextLayer = [];
    for (let i = 0; i < layer.length; i++) {
      const state = layer[i];
      if (seen[state]) continue;
      seen[state] = 1;
      const b = Math.floor(state / cells);
      const p = state % cells;
      if (b === target) return pushes;
      const pr = Math.floor(p / n);
      const pc = p % n;
      for (const [dr, dc] of dirs) {
        const r = pr + dr;
        const c = pc + dc;
        if (!free(r, c)) continue;
        const q = r * n + c;
        if (q === b) {
          // The player walks into the box: push it one cell further.
          if (free(r + dr, c + dc)) {
            const nb = (r + dr) * n + (c + dc);
            if (!seen[nb * cells + q]) nextLayer.push(nb * cells + q);
          }
        } else if (!seen[b * cells + q]) {
          layer.push(b * cells + q);
        }
      }
    }
    layer = nextLayer;
    pushes++;
  }
  return -1;
};

module.exports = { minPushBox };
