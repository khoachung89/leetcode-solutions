/**
 * @param {number[][]} matrix
 * @return {number}
 */
var longestIncreasingPath = function (matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // indeg[r*n+c] = number of strictly smaller neighbours (edges go small -> large).
  const indeg = new Int32Array(m * n);
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] < matrix[r][c]) indeg[r * n + c]++;
      }
    }
  }
  let layer = [];
  for (let i = 0; i < m * n; i++) if (indeg[i] === 0) layer.push(i);
  let length = 0;
  while (layer.length) {
    // peel the DAG one layer at a time (Kahn's algorithm)
    length++;
    const next = [];
    for (const cell of layer) {
      const r = Math.floor(cell / n);
      const c = cell % n;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] > matrix[r][c]) {
          if (--indeg[nr * n + nc] === 0) next.push(nr * n + nc);
        }
      }
    }
    layer = next;
  }
  return length;
};

module.exports = { longestIncreasingPath };
