/**
 * @param {number[][]} grid
 * @return {number}
 */
var minDays = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  let landCount = 0;
  let start = -1;
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (grid[r][c] === 1) {
        landCount++;
        if (start < 0) start = r * n + c;
      }
  if (landCount === 0) return 0;
  const disc = new Array(m * n).fill(-1);
  const low = new Array(m * n).fill(0);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let timer = 0;
  let found = false; // an articulation point exists

  const dfs = (r, c, parent) => {
    const id = r * n + c;
    disc[id] = low[id] = timer++;
    let children = 0;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] === 0) continue;
      const nid = nr * n + nc;
      if (nid === parent) continue;
      if (disc[nid] === -1) {
        children++;
        dfs(nr, nc, id);
        low[id] = Math.min(low[id], low[nid]);
        if (parent !== -1 && low[nid] >= disc[id]) found = true;
      } else {
        low[id] = Math.min(low[id], disc[nid]);
      }
    }
    if (parent === -1 && children > 1) found = true;
  };

  dfs(Math.floor(start / n), start % n, -1);
  if (timer !== landCount) return 0; // already more than one island
  if (landCount === 1) return 1;
  return found ? 1 : 2;
};

module.exports = { minDays };
