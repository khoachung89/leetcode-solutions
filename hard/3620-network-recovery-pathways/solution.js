/**
 * @param {number[][]} edges
 * @param {boolean[]} online
 * @param {number} k
 * @return {number}
 */
var findMaxPathScore = function (edges, online, k) {
  const n = online.length;
  // keep only edges whose both ends are online
  const good = edges.filter(([u, v]) => online[u] && online[v]);
  const adj = Array.from({ length: n }, () => []);
  const indeg = new Array(n).fill(0);
  for (const [u, v, c] of good) {
    adj[u].push([v, c]);
    indeg[v]++;
  }
  // topological order of the DAG (Kahn)
  const order = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) order.push(i);
  for (let h = 0; h < order.length; h++) {
    for (const [v] of adj[order[h]]) if (--indeg[v] === 0) order.push(v);
  }

  // cheapest path 0 -> n-1 using only edges with cost >= limit
  const feasible = (limit) => {
    const dist = new Array(n).fill(Infinity);
    dist[0] = 0;
    for (const u of order) {
      const du = dist[u];
      if (du === Infinity) continue;
      for (const [v, c] of adj[u]) {
        if (c >= limit && du + c < dist[v]) dist[v] = du + c;
      }
    }
    return dist[n - 1] <= k;
  };

  const costs = [...new Set(good.map((e) => e[2]))].sort((a, b) => a - b);
  if (costs.length === 0 || !feasible(costs[0])) return -1;
  let lo = 0, hi = costs.length - 1; // costs[lo] is always feasible
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (feasible(costs[mid])) lo = mid;
    else hi = mid - 1;
  }
  return costs[lo];
};

module.exports = { findMaxPathScore };
