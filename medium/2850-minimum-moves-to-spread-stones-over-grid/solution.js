/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumMoves = function (grid) {
  const empty = []; // cells that need a stone
  const extra = []; // one entry per surplus stone
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (grid[r][c] === 0) empty.push([r, c]);
      else for (let s = 1; s < grid[r][c]; s++) extra.push([r, c]);
    }
  }
  const m = empty.length;
  const used = new Array(m).fill(false);
  let best = Infinity;
  // assign the i-th surplus stone to some still-empty cell
  const dfs = (i, cost) => {
    if (cost >= best) return;
    if (i === m) {
      best = cost;
      return;
    }
    const [r, c] = extra[i];
    for (let j = 0; j < m; j++) {
      if (used[j]) continue;
      used[j] = true;
      dfs(i + 1, cost + Math.abs(r - empty[j][0]) + Math.abs(c - empty[j][1]));
      used[j] = false;
    }
  };
  dfs(0, 0);
  return best;
};

module.exports = { minimumMoves };
