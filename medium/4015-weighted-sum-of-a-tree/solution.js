/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @return {number}
 */
var weightedSum = function (parent, nums) {
  // BFS from the root gives every depth (a parent may have a larger label than its
  // child, so we cannot fill depths in index order). Then h = max depth and the
  // answer is sum(nums[i] * (h - depth[i] + 1)). It stays below 2^53 (at most about
  // 5 * 10^15 for a chain), so plain numbers are exact.
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const depth = new Array(n).fill(0);
  depth[0] = 1;
  const order = [0];
  for (let k = 0; k < order.length; k++) {
    const u = order[k];
    for (const v of children[u]) {
      depth[v] = depth[u] + 1;
      order.push(v);
    }
  }
  let h = 0;
  for (const d of depth) h = Math.max(h, d);
  let sum = 0;
  for (let i = 0; i < n; i++) sum += nums[i] * (h - depth[i] + 1);
  return sum;
};

module.exports = { weightedSum };
