/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
var componentValue = function (nums, edges) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // One traversal order from node 0 (children appear after parents).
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
  const total = nums.reduce((s, x) => s + x, 0);

  const canSplit = (target) => {
    // Leftover sum of each subtree after cutting off finished components.
    const rest = nums.slice();
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      if (rest[u] > target) return false;
      if (rest[u] === target) rest[u] = 0; // cut the edge above u
      if (parent[u] >= 0) rest[parent[u]] += rest[u];
    }
    return rest[0] === 0;
  };

  // Try the most components first; k components need total % k === 0.
  for (let k = n; k >= 1; k--) {
    if (total % k === 0 && canSplit(total / k)) return k - 1;
  }
  return 0;
};

module.exports = { componentValue };
