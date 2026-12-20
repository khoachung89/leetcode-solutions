/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestPathBinaryMatrix = function (grid) {
  const n = grid.length;
  if (grid[0][0] || grid[n - 1][n - 1]) return -1;
  grid[0][0] = 1; // mark visited by blocking the cell
  const queue = [[0, 0, 1]]; // row, col, cells on the path so far
  for (let head = 0; head < queue.length; head++) {
    const [r, c, d] = queue[head];
    if (r === n - 1 && c === n - 1) return d;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0) {
          grid[nr][nc] = 1;
          queue.push([nr, nc, d + 1]);
        }
      }
    }
  }
  return -1;
};

module.exports = { shortestPathBinaryMatrix };
