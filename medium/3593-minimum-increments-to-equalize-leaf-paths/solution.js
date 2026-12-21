/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} cost
 * @return {number}
 */
var minIncrease = function (n, edges, cost) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Array(n).fill(-1);
  const order = [];
  const seen = new Array(n).fill(false);
  seen[0] = true;
  const stack = [0];
  while (stack.length) {
    const u = stack.pop();
    order.push(u);
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        stack.push(v);
      }
    }
  }
  const best = new Array(n).fill(0); // heaviest path from a node down to a leaf
  const top = new Array(n).fill(0); // largest best[] among a node's children
  // children before parents
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    best[u] = cost[u] + top[u];
    const p = parent[u];
    if (p !== -1 && best[u] > top[p]) top[p] = best[u];
  }
  let changes = 0;
  // a child lighter than its heaviest sibling must have its own cost raised once
  for (let u = 1; u < n; u++) if (best[u] < top[parent[u]]) changes++;
  return changes;
};

module.exports = { minIncrease };
