/**
 * @param {string[]} grid
 * @return {number}
 */
var shortestPathAllKeys = function (grid) {
  const m = grid.length, n = grid[0].length;
  let allKeys = 0, sr = 0, sc = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const ch = grid[r][c];
      if (ch === "@") { sr = r; sc = c; }
      else if (ch >= "a" && ch <= "f") allKeys |= 1 << (ch.charCodeAt(0) - 97);
    }
  }
  // A state is (row, col, keys held); the same cell with other keys is a different state.
  const states = allKeys + 1;
  const seen = new Uint8Array(m * n * states);
  seen[(sr * n + sc) * states] = 1;
  let queue = [[sr, sc, 0]];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let steps = 0; queue.length > 0; steps++) {
    const next = [];
    for (const [r, c, keys] of queue) {
      if (keys === allKeys) return steps;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
        const ch = grid[nr][nc];
        if (ch === "#") continue;
        if (ch >= "A" && ch <= "F" && !((keys >> (ch.charCodeAt(0) - 65)) & 1)) continue; // locked
        const nkeys = ch >= "a" && ch <= "f" ? keys | (1 << (ch.charCodeAt(0) - 97)) : keys;
        const id = (nr * n + nc) * states + nkeys;
        if (!seen[id]) {
          seen[id] = 1;
          next.push([nr, nc, nkeys]);
        }
      }
    }
    queue = next;
  }
  return -1;
};

module.exports = { shortestPathAllKeys };
