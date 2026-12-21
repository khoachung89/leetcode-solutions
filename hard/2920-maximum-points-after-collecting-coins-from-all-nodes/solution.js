const MAX_HALVINGS = 14; // coins <= 10^4 < 2^14, so 14 halvings make every value 0

/**
 * @param {number[][]} edges
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
var maximumPoints = function (edges, coins, k) {
  const n = coins.length;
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
  const S = MAX_HALVINGS + 1;
  // childSum[u * S + j] = sum of best[c][j] over the children c of u.
  const childSum = new Float64Array(n * S);
  const row = new Float64Array(S);
  let rootBest = 0;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const base = u * S;
    for (let j = 0; j < S; j++) {
      const nj = Math.min(j + 1, MAX_HALVINGS);
      const keep = (coins[u] >> j) - k + childSum[base + j]; // first way: lose k
      const halve = (coins[u] >> (j + 1)) + childSum[base + nj]; // second way: halve the subtree
      row[j] = Math.max(keep, halve);
    }
    if (u === 0) rootBest = row[0];
    const p = parent[u];
    if (p >= 0) {
      const pb = p * S;
      for (let j = 0; j < S; j++) childSum[pb + j] += row[j];
    }
  }
  return rootBest;
};

module.exports = { maximumPoints };
