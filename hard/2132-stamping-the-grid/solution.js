/**
 * @param {number[][]} grid
 * @param {number} stampHeight
 * @param {number} stampWidth
 * @return {boolean}
 */
var possibleToStamp = function (grid, stampHeight, stampWidth) {
  const m = grid.length;
  const n = grid[0].length;
  const pre = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      pre[i + 1][j + 1] = pre[i][j + 1] + pre[i + 1][j] - pre[i][j] + grid[i][j];
    }
  }
  const diff = Array.from({ length: m + 2 }, () => new Int32Array(n + 2));
  for (let i = 0; i + stampHeight <= m; i++) {
    for (let j = 0; j + stampWidth <= n; j++) {
      const r2 = i + stampHeight;
      const c2 = j + stampWidth;
      if (pre[r2][c2] - pre[i][c2] - pre[r2][j] + pre[i][j] === 0) {
        diff[i + 1][j + 1] += 1;
        diff[i + 1][c2 + 1] -= 1;
        diff[r2 + 1][j + 1] -= 1;
        diff[r2 + 1][c2 + 1] += 1;
      }
    }
  }
  const cover = Array.from({ length: m + 2 }, () => new Int32Array(n + 2));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      cover[i][j] = cover[i - 1][j] + cover[i][j - 1] - cover[i - 1][j - 1] + diff[i][j];
      if (grid[i - 1][j - 1] === 0 && cover[i][j] === 0) return false;
    }
  }
  return true;
};

module.exports = { possibleToStamp };
