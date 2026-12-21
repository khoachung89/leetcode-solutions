/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subtreeInversionSum = function (edges, nums, k) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const parent = new Int32Array(n).fill(-1);
  const seen = new Uint8Array(n);
  const order = [0];
  seen[0] = 1;
  for (let i = 0; i < order.length; i++) { // BFS order: parents before children
    const u = order[i];
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = 1;
        parent[v] = u;
        order.push(v);
      }
    }
  }
  const K = k + 1;
  // child[u][s * K + d]: sum of the children's best values when the sign from above is s
  // (0: +, 1: -) and the nearest inverted ancestor of u is d edges up (d = k: far enough).
  const child = new Array(n).fill(null);
  let rootDp = null;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const cs = child[u] || new Float64Array(2 * K);
    const cur = new Float64Array(2 * K);
    for (let s = 0; s < 2; s++) {
      const val = s === 0 ? nums[u] : -nums[u];
      for (let d = 1; d <= k; d++) {
        let keep = val + cs[s * K + Math.min(d + 1, k)];
        if (d === k) keep = Math.max(keep, -val + cs[(1 - s) * K + 1]);
        cur[s * K + d] = keep;
      }
    }
    child[u] = null;
    const p = parent[u];
    if (p >= 0) {
      if (!child[p]) child[p] = new Float64Array(2 * K);
      const ps = child[p];
      for (let j = 0; j < 2 * K; j++) ps[j] += cur[j];
    } else {
      rootDp = cur;
    }
  }
  return rootDp[k];
};

module.exports = { subtreeInversionSum };
