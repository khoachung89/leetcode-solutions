/**
 * @param {number} n
 * @param {string} colors
 * @param {number[][]} edges
 * @return {number}
 */
var minCost = function (n, colors, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n).fill(-1);
  const seen = new Uint8Array(n);
  const order = [0];
  seen[0] = 1;
  for (let h = 0; h < order.length; h++) {
    const u = order[h];
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = 1;
        parent[v] = u;
        order.push(v);
      }
    }
  }
  const size = new Array(n).fill(1);
  for (let h = n - 1; h >= 0; h--) {
    const u = order[h];
    if (parent[u] >= 0) size[parent[u]] += size[u];
  }
  const outCost = new Array(n).fill(0);
  const inCost = new Array(n).fill(0);
  for (let u = 0; u < n; u++) {
    if (colors[u] === 'R') outCost[u] = size[u];
    else inCost[u] = size[u];
  }
  for (let h = n - 1; h >= 0; h--) {
    const u = order[h], p = parent[u];
    if (p >= 0) {
      outCost[p] += outCost[u];
      inCost[p] += Math.min(inCost[u], outCost[u]);
    }
  }
  const totalOut = outCost[0];
  let best = totalOut;
  for (let u = 0; u < n; u++) best = Math.min(best, inCost[u] + totalOut - outCost[u]);
  return best;
};

module.exports = { minCost };
