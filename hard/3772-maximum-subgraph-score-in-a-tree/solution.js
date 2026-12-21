/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} good
 * @return {number[]}
 */
var maxSubgraphScore = function (n, edges, good) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const val = good.map((g) => (g ? 1 : -1));
  const parent = new Array(n).fill(-1);
  const seen = new Uint8Array(n);
  const order = [];
  const stack = [0];
  seen[0] = 1;
  while (stack.length) {
    const u = stack.pop();
    order.push(u);
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = 1;
        parent[v] = u;
        stack.push(v);
      }
    }
  }
  // down[u]: best connected set inside u's subtree that contains u
  const down = val.slice();
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (parent[u] >= 0 && down[u] > 0) down[parent[u]] += down[u];
  }
  // rerooting: add the best gain from the part outside each subtree
  const ans = new Array(n).fill(0);
  ans[0] = down[0];
  for (const u of order) {
    const p = parent[u];
    if (p >= 0) {
      const outside = ans[p] - Math.max(down[u], 0);
      ans[u] = down[u] + Math.max(outside, 0);
    }
  }
  return ans;
};

module.exports = { maxSubgraphScore };
