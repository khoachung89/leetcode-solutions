/**
 * @param {number} n
 * @param {number[]} nums
 * @param {number} maxDiff
 * @param {number[][]} queries
 * @return {number[]}
 */
var pathExistenceQueries = function (n, nums, maxDiff, queries) {
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums[a] - nums[b]);
  const pos = new Array(n);
  order.forEach((i, p) => (pos[i] = p));
  const vals = order.map((i) => nums[i]);

  // reach[p]: the farthest sorted position one edge from p can reach
  const reach = new Array(n);
  let j = 0;
  for (let p = 0; p < n; p++) {
    if (j < p) j = p;
    while (j + 1 < n && vals[j + 1] - vals[p] <= maxDiff) j++;
    reach[p] = j;
  }

  let levels = 1;
  while (1 << levels <= n) levels++;
  const up = [reach];
  for (let k = 1; k < levels; k++) {
    const prev = up[k - 1];
    up.push(prev.map((q) => prev[q]));
  }

  return queries.map(([u, v]) => {
    let a = pos[u];
    let b = pos[v];
    if (a === b) return 0;
    if (a > b) [a, b] = [b, a];
    // jump as far as possible while still short of b, then one final edge
    let steps = 0;
    let cur = a;
    for (let k = levels - 1; k >= 0; k--) {
      if (up[k][cur] < b) {
        cur = up[k][cur];
        steps += 1 << k;
      }
    }
    return reach[cur] >= b ? steps + 1 : -1;
  });
};

module.exports = { pathExistenceQueries };
