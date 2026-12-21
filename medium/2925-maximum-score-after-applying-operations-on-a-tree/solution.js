/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var maximumScoreAfterOperations = function (edges, values) {
  const n = values.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  // BFS order from the root, so children come after their parent.
  const parent = new Int32Array(n).fill(-1);
  const order = [0];
  const seen = new Uint8Array(n);
  seen[0] = 1;
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = 1;
        parent[v] = u;
        order.push(v);
      }
    }
  }
  // keep[u] = smallest total value left untaken in u's subtree
  // so that every root-to-leaf path through u keeps a non-zero value.
  const childKeep = new Float64Array(n);
  const hasChild = new Uint8Array(n);
  const keep = new Float64Array(n);
  let total = 0;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    total += values[u];
    keep[u] = hasChild[u] ? Math.min(values[u], childKeep[u]) : values[u];
    const p = parent[u];
    if (p >= 0) {
      hasChild[p] = 1;
      childKeep[p] += keep[u];
    }
  }
  return total - keep[0];
};

module.exports = { maximumScoreAfterOperations };
