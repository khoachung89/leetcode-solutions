/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
var constructGridLayout = function (n, edges) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
  const deg = graph.map((g) => g.length);
  // A node of smallest degree is a corner (or an end of a path).
  let start = 0;
  for (let v = 1; v < n; v++) if (deg[v] < deg[start]) start = v;
  const seen = new Array(n).fill(false);
  seen[start] = true;
  const row = [start];
  const unvisited = (u) => graph[u].filter((v) => !seen[v]);
  if (deg[start] === 1) {
    // The grid is a single path: walk it.
    while (row.length < n) {
      const nxt = unvisited(row[row.length - 1])[0];
      seen[nxt] = true;
      row.push(nxt);
    }
    return [row];
  }
  // First row: follow the border from this corner to the next corner,
  // always stepping to the unvisited neighbour of smallest degree.
  while (row.length === 1 || deg[row[row.length - 1]] !== deg[start]) {
    let nxt = -1;
    for (const v of unvisited(row[row.length - 1])) if (nxt === -1 || deg[v] < deg[nxt]) nxt = v;
    seen[nxt] = true;
    row.push(nxt);
  }
  const grid = [row];
  // Every later row: each node's only unvisited neighbour is the one below it.
  const rows = n / row.length;
  for (let r = 1; r < rows; r++) {
    const below = [];
    for (const u of grid[grid.length - 1]) {
      const v = unvisited(u)[0];
      seen[v] = true;
      below.push(v);
    }
    grid.push(below);
  }
  return grid;
};

module.exports = { constructGridLayout };
