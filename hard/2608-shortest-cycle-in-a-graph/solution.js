/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var findShortestCycle = function (n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  let best = Infinity;
  const dist = new Array(n);
  const parent = new Array(n);
  for (let source = 0; source < n; source++) {
    dist.fill(-1);
    parent.fill(-1);
    dist[source] = 0;
    const queue = [source];
    for (let head = 0; head < queue.length; head++) {
      const u = queue[head];
      for (const v of adj[u]) {
        if (dist[v] === -1) {
          dist[v] = dist[u] + 1;
          parent[v] = u;
          queue.push(v);
        } else if (parent[u] !== v) {
          best = Math.min(best, dist[u] + dist[v] + 1);
        }
      }
    }
  }
  return best === Infinity ? -1 : best;
};

module.exports = { findShortestCycle };
