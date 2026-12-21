/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minimumWeight = function (edges, queries) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  let LOG = 1;
  while (1 << LOG < n) LOG++;
  const up = Array.from({ length: LOG }, () => new Int32Array(n));
  const depth = new Int32Array(n);
  const dist = new Float64Array(n); // weighted distance from root 0
  const seen = new Uint8Array(n);
  seen[0] = 1;
  const stack = [0];
  while (stack.length) {
    const u = stack.pop();
    for (const [v, w] of adj[u]) {
      if (!seen[v]) {
        seen[v] = 1;
        up[0][v] = u;
        depth[v] = depth[u] + 1;
        dist[v] = dist[u] + w;
        stack.push(v);
      }
    }
  }
  for (let k = 1; k < LOG; k++)
    for (let v = 0; v < n; v++) up[k][v] = up[k - 1][up[k - 1][v]];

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
  const d = (a, b) => dist[a] + dist[b] - 2 * dist[lca(a, b)];

  // The three pairwise paths cover every edge of the connecting subtree exactly twice.
  return queries.map(([a, b, c]) => (d(a, b) + d(a, c) + d(b, c)) / 2);
};

module.exports = { minimumWeight };
