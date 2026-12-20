/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @return {number}
 */
var maxOutput = function (n, edges, price) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // iterative DFS order from node 0 (avoids deep recursion)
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
  // full[u]: best downward path from u, far end counted
  // cut[u]:  best downward path from u, far end left out
  const full = new Array(n).fill(0);
  const cut = new Array(n).fill(0);
  let ans = 0;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    let f = price[u], c = 0;
    for (const v of adj[u]) {
      if (v === parent[u]) continue;
      // join the best branch seen so far with branch v; exactly one end is left out
      ans = Math.max(ans, f + cut[v], c + full[v]);
      f = Math.max(f, full[v] + price[u]);
      c = Math.max(c, cut[v] + price[u]);
    }
    full[u] = f;
    cut[u] = c;
  }
  return ans;
};

module.exports = { maxOutput };
