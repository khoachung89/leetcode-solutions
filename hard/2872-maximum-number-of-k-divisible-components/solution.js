/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} values
 * @param {number} k
 * @return {number}
 */
var maxKDivisibleComponents = function (n, edges, values, k) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // BFS order from node 0; parents come before children
  const parent = new Array(n).fill(-1);
  const seen = new Array(n).fill(false);
  const order = [0];
  seen[0] = true;
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        order.push(v);
      }
    }
  }
  const rem = values.map((v) => v % k); // subtree sum modulo k
  let components = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (rem[u] === 0) components++;
    else if (parent[u] >= 0) rem[parent[u]] = (rem[parent[u]] + rem[u]) % k;
  }
  return components;
};

module.exports = { maxKDivisibleComponents };
