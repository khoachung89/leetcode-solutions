/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var minTrioDegree = function (n, edges) {
  const adj = Array.from({ length: n + 1 }, () => new Uint8Array(n + 1));
  const deg = new Array(n + 1).fill(0);
  for (const [u, v] of edges) {
    adj[u][v] = adj[v][u] = 1;
    deg[u]++;
    deg[v]++;
  }
  let best = Infinity;
  for (const [u, v] of edges) {
    // every common neighbour w closes a triangle u-v-w
    for (let w = 1; w <= n; w++) {
      if (adj[u][w] && adj[v][w]) {
        // each trio member has 2 edges inside the trio
        best = Math.min(best, deg[u] + deg[v] + deg[w] - 6);
      }
    }
  }
  return best === Infinity ? -1 : best;
};

module.exports = { minTrioDegree };
