/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @param {number[][]} trips
 * @return {number}
 */
var minimumTotalPrice = function (n, edges, price, trips) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }

  // 1) How many times each node is used over all trips.
  const count = new Array(n).fill(0);
  for (const [start, end] of trips) {
    const parent = new Array(n).fill(-1);
    parent[start] = start;
    const stack = [start];
    while (stack.length) {
      const u = stack.pop();
      for (const v of adj[u]) {
        if (parent[v] === -1) {
          parent[v] = u;
          stack.push(v);
        }
      }
    }
    let node = end;
    for (;;) {
      count[node]++;
      if (node === start) break;
      node = parent[node];
    }
  }

  // 2) Tree DP rooted at 0: full[u] / half[u] = cheapest cost of u's subtree
  //    when u keeps its price / u is halved (then no child may be halved).
  const order = [0];
  const par = new Array(n).fill(-1);
  par[0] = 0;
  for (let h = 0; h < order.length; h++) {
    const u = order[h];
    for (const v of adj[u]) {
      if (par[v] === -1) {
        par[v] = u;
        order.push(v);
      }
    }
  }
  const full = count.map((c, u) => c * price[u]);
  const half = count.map((c, u) => (c * price[u]) / 2); // prices are even
  for (let k = order.length - 1; k > 0; k--) {
    const u = order[k];
    const p = par[u];
    full[p] += Math.min(full[u], half[u]);
    half[p] += full[u];
  }
  return Math.min(full[0], half[0]);
};

module.exports = { minimumTotalPrice };
