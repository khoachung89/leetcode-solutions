/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
var specialNodes = function (n, edges, x, y, z) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const bfs = (src) => {
    const dist = new Array(n).fill(-1);
    dist[src] = 0;
    const q = [src];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const v of adj[u]) {
        if (dist[v] < 0) {
          dist[v] = dist[u] + 1;
          q.push(v);
        }
      }
    }
    return dist;
  };
  const dx = bfs(x), dy = bfs(y), dz = bfs(z);
  let count = 0;
  for (let u = 0; u < n; u++) {
    const [a, b, c] = [dx[u], dy[u], dz[u]].sort((p, q) => p - q);
    if (a * a + b * b === c * c) count++;
  }
  return count;
};

module.exports = { specialNodes };
