/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var assignEdgeWeights = function (edges, queries) {
  const MOD = 1000000007;
  const n = edges.length + 1;
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  let LOG = 1;
  while (1 << LOG < n + 1) LOG++;
  const up = Array.from({ length: LOG }, () => new Int32Array(n + 1).fill(1));
  const depth = new Int32Array(n + 1);
  const seen = new Uint8Array(n + 1);
  seen[1] = 1;
  const stack = [1];
  while (stack.length) {
    const u = stack.pop();
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = 1;
        up[0][v] = u;
        depth[v] = depth[u] + 1;
        stack.push(v);
      }
    }
  }
  for (let k = 1; k < LOG; k++)
    for (let v = 1; v <= n; v++) up[k][v] = up[k - 1][up[k - 1][v]];

  const lca = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    let diff = depth[a] - depth[b];
    for (let k = 0; diff > 0; k++, diff >>= 1) if (diff & 1) a = up[k][a];
    if (a === b) return a;
    for (let k = LOG - 1; k >= 0; k--)
      if (up[k][a] !== up[k][b]) {
        a = up[k][a];
        b = up[k][b];
      }
    return up[0][a];
  };

  const pow2 = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) pow2[i] = (pow2[i - 1] * 2) % MOD;
  return queries.map(([u, v]) => {
    const length = depth[u] + depth[v] - 2 * depth[lca(u, v)];
    return length > 0 ? pow2[length - 1] : 0;
  });
};

module.exports = { assignEdgeWeights };
