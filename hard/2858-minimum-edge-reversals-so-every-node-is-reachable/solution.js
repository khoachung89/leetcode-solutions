/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var minEdgeReversals = function (n, edges) {
  // adj[u] holds [v, w]: w = 0 if the edge already points u -> v, 1 if it must be reversed.
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push([v, 0]);
    adj[v].push([u, 1]);
  }

  // Pass 1: reversals needed with node 0 as the root, plus a BFS order.
  const parent = new Array(n).fill(-1);
  const seen = new Array(n).fill(false);
  const order = [0];
  seen[0] = true;
  let base = 0;
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const [v, w] of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        base += w;
        order.push(v);
      }
    }
  }

  // Pass 2: move the root across one edge at a time (rerooting).
  const ans = new Array(n).fill(0);
  ans[0] = base;
  for (const u of order) {
    for (const [v, w] of adj[u]) {
      // Edge u -> v costs w from u's side and 1 - w from v's side.
      if (parent[v] === u) ans[v] = ans[u] + (w === 0 ? 1 : -1);
    }
  }
  return ans;
};

module.exports = { minEdgeReversals };
