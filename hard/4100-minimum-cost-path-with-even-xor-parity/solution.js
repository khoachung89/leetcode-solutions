/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var minActivationCost = function (edges, values) {
  const n = values.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, c] of edges) {
    adj[u].push([v, c]);
    adj[v].push([u, c]);
  }
  // popcount(x ^ y) has the parity of popcount(x) + popcount(y), so only each node's parity matters.
  const bit = values.map((x) => {
    let p = 0;
    while (x > 0) {
      p ^= x & 1;
      x = Math.floor(x / 2);
    }
    return p;
  });

  // Iterative DFS order from node 0 (parents before children).
  const parent = new Array(n).fill(-1);
  const upCost = new Array(n).fill(0);
  const order = [];
  const seen = new Array(n).fill(false);
  seen[0] = true;
  const stack = [0];
  while (stack.length) {
    const u = stack.pop();
    order.push(u);
    for (const [v, c] of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        upCost[v] = c;
        stack.push(v);
      }
    }
  }

  // down[u][p]: cheapest path from u down into its subtree (u alone counts) with node parity p.
  const down = Array.from({ length: n }, () => [Infinity, Infinity]);
  for (let u = 0; u < n; u++) down[u][bit[u]] = 0;
  let best = Infinity;
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    const u = parent[v];
    if (u < 0) continue;
    const c = upCost[v];
    const du = down[u];
    const dv = down[v];
    // Join a path ending at u with one going down through v: total parity p ^ p = 0.
    for (let p = 0; p < 2; p++) best = Math.min(best, dv[p] + c + du[p]);
    for (let q = 0; q < 2; q++) du[bit[u] ^ q] = Math.min(du[bit[u] ^ q], dv[q] + c);
  }
  return best === Infinity ? -1 : best;
};

module.exports = { minActivationCost };
