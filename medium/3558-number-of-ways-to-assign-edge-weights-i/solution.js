/**
 * @param {number[][]} edges
 * @return {number}
 */
var assignEdgeWeights = function (edges) {
  const MOD = 1000000007n;
  const n = edges.length + 1;
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const depth = new Int32Array(n + 1).fill(-1);
  depth[1] = 0;
  const queue = [1];
  let maxDepth = 0;
  for (let h = 0; h < queue.length; h++) {
    const u = queue[h];
    maxDepth = Math.max(maxDepth, depth[u]);
    for (const v of adj[u]) {
      if (depth[v] < 0) {
        depth[v] = depth[u] + 1;
        queue.push(v);
      }
    }
  }
  // Free choice on all edges but one; the last edge fixes the parity.
  let result = 1n, base = 2n, e = maxDepth - 1;
  while (e > 0) {
    if (e & 1) result = (result * base) % MOD;
    base = (base * base) % MOD;
    e >>= 1;
  }
  return Number(result);
};

module.exports = { assignEdgeWeights };
