/**
 * @param {character[][]} maze
 * @param {number[]} entrance
 * @return {number}
 */
var nearestExit = function (maze, entrance) {
  const m = maze.length, n = maze[0].length;
  const seen = Array.from({ length: m }, () => new Array(n).fill(false));
  const [sr, sc] = entrance;
  seen[sr][sc] = true;
  const queue = [[sr, sc, 0]];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let head = 0; head < queue.length; head++) {
    const [r, c, d] = queue[head];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr][nc] || maze[nr][nc] !== ".") continue;
      if (nr === 0 || nr === m - 1 || nc === 0 || nc === n - 1) return d + 1;
      seen[nr][nc] = true;
      queue.push([nr, nc, d + 1]);
    }
  }
  return -1;
};

module.exports = { nearestExit };
