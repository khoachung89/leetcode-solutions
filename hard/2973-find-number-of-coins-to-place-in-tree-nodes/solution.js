/**
 * @param {number[][]} edges
 * @param {number[]} cost
 * @return {number[]}
 */
var placedCoins = function (edges, cost) {
  const n = cost.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // iterative DFS order from the root, so deep trees do not overflow the stack
  const parent = new Array(n).fill(-1);
  const seen = new Array(n).fill(false);
  const order = [];
  const stack = [0];
  seen[0] = true;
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
  const size = new Array(n).fill(1);
  // keep[u]: the 3 largest and 2 smallest costs of u's subtree (sorted)
  const keep = cost.map((c) => [c]);
  const ans = new Array(n).fill(0);
  for (let k = n - 1; k >= 0; k--) {
    const u = order[k]; // children are finished before their parent
    let vals = keep[u].sort((a, b) => a - b);
    if (vals.length > 5) vals = [...vals.slice(0, 2), ...vals.slice(-3)];
    keep[u] = vals;
    const m = vals.length;
    if (size[u] < 3) ans[u] = 1;
    else {
      const best = Math.max(vals[m - 1] * vals[m - 2] * vals[m - 3], vals[0] * vals[1] * vals[m - 1]);
      ans[u] = Math.max(best, 0);
    }
    const p = parent[u];
    if (p >= 0) {
      size[p] += size[u];
      keep[p].push(...vals);
    }
  }
  return ans;
};

module.exports = { placedCoins };
