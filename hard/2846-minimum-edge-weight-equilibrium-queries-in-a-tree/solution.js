/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minOperationsQueries = function (n, edges, queries) {
  const W = 27; // weights are 1..26
  let LOG = 1;
  while (1 << LOG <= n) LOG++;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  // cnt[v * W + w]: edges of weight w on the path root -> v
  const cnt = new Int32Array(n * W);
  const depth = new Int32Array(n);
  const up = Array.from({ length: LOG }, () => new Int32Array(n));
  const seen = new Uint8Array(n);
  seen[0] = 1;
  const stack = [0];
  while (stack.length) {
    const u = stack.pop();
    for (const [v, w] of adj[u]) {
      if (seen[v]) continue;
      seen[v] = 1;
      depth[v] = depth[u] + 1;
      up[0][v] = u;
      for (let x = 0; x < W; x++) cnt[v * W + x] = cnt[u * W + x];
      cnt[v * W + w]++;
      stack.push(v);
    }
  }
  for (let j = 1; j < LOG; j++) {
    const prev = up[j - 1];
    const cur = up[j];
    for (let v = 0; v < n; v++) cur[v] = prev[prev[v]];
  }
  const lca = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    let diff = depth[a] - depth[b];
    for (let j = 0; diff; j++, diff >>= 1) if (diff & 1) a = up[j][a];
    if (a === b) return a;
    for (let j = LOG - 1; j >= 0; j--) {
      if (up[j][a] !== up[j][b]) {
        a = up[j][a];
        b = up[j][b];
      }
    }
    return up[0][a];
  };
  const ans = [];
  for (const [a, b] of queries) {
    const c = lca(a, b);
    const length = depth[a] + depth[b] - 2 * depth[c];
    let best = 0;
    for (let w = 1; w < W; w++) {
      best = Math.max(best, cnt[a * W + w] + cnt[b * W + w] - 2 * cnt[c * W + w]);
    }
    ans.push(length - best);
  }
  return ans;
};

module.exports = { minOperationsQueries };
