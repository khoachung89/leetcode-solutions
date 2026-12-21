/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var solveQueries = function (nums, queries) {
  const n = nums.length;
  const positions = new Map();
  for (let i = 0; i < n; i++) {
    if (!positions.has(nums[i])) positions.set(nums[i], []);
    positions.get(nums[i]).push(i);
  }
  const best = new Array(n).fill(-1);
  for (const idx of positions.values()) {
    const m = idx.length;
    if (m === 1) continue;
    for (let p = 0; p < m; p++) {
      const i = idx[p];
      // the nearest equal values are the previous and next index in the group (wrapping around)
      for (const j of [idx[(p - 1 + m) % m], idx[(p + 1) % m]]) {
        let d = Math.abs(i - j);
        d = Math.min(d, n - d);
        if (best[i] === -1 || d < best[i]) best[i] = d;
      }
    }
  }
  return queries.map((q) => best[q]);
};

module.exports = { solveQueries };
