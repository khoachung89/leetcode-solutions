/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestBridge = function (grid) {
  const n = grid.length;
  const seen = Array.from({ length: n }, () => new Array(n).fill(false));
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // 1. Find any land cell and mark its whole island (iterative DFS).
  let sr = -1, sc = -1;
  for (let r = 0; r < n && sr < 0; r++)
    for (let c = 0; c < n; c++)
      if (grid[r][c] === 1) { sr = r; sc = c; break; }
  let queue = [];
  const stack = [[sr, sc]];
  seen[sr][sc] = true;
  while (stack.length) {
    const [r, c] = stack.pop();
    queue.push([r, c]); // every cell of the first island is a BFS source
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc] && grid[nr][nc] === 1) {
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
  }

  // 2. Multi-source BFS outwards, one layer of water per step.
  let steps = 0;
  while (queue.length) {
    const next = [];
    for (const [r, c] of queue) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) {
          if (grid[nr][nc] === 1) return steps; // reached the second island
          seen[nr][nc] = true;
          next.push([nr, nc]);
        }
      }
    }
    queue = next;
    steps++;
  }
  return -1;
};

module.exports = { shortestBridge };
