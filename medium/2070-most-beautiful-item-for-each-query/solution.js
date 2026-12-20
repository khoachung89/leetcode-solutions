/**
 * @param {number[][]} items
 * @param {number[]} queries
 * @return {number[]}
 */
var maximumBeauty = function (items, queries) {
  const sorted = [...items].sort((a, b) => a[0] - b[0]);
  const n = sorted.length;
  const best = new Array(n); // best[i] = max beauty among the i + 1 cheapest items
  let running = 0;
  for (let i = 0; i < n; i++) {
    running = Math.max(running, sorted[i][1]);
    best[i] = running;
  }
  return queries.map((q) => {
    // count items with price <= q (first index whose price is > q)
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid][0] <= q) lo = mid + 1;
      else hi = mid;
    }
    return lo > 0 ? best[lo - 1] : 0;
  });
};

module.exports = { maximumBeauty };
