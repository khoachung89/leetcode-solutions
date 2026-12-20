/**
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var networkDelayTime = function (times, n, k) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) adj[u].push([v, w]);
  const dist = new Array(n + 1).fill(Infinity);
  const done = new Array(n + 1).fill(false);
  dist[k] = 0;
  // Dense Dijkstra: n is small, so picking the closest node by scanning is enough.
  for (let round = 0; round < n; round++) {
    let u = -1, best = Infinity;
    for (let v = 1; v <= n; v++) {
      if (!done[v] && dist[v] < best) {
        u = v;
        best = dist[v];
      }
    }
    if (u === -1) break;
    done[u] = true;
    for (const [v, w] of adj[u]) {
      if (best + w < dist[v]) dist[v] = best + w;
    }
  }
  let ans = 0;
  for (let v = 1; v <= n; v++) ans = Math.max(ans, dist[v]);
  return ans === Infinity ? -1 : ans;
};

module.exports = { networkDelayTime };
