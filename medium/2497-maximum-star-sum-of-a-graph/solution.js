/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var maxStarSum = function (vals, edges, k) {
  const n = vals.length;
  const gains = Array.from({ length: n }, () => []); // positive neighbour values only
  for (const [a, b] of edges) {
    if (vals[b] > 0) gains[a].push(vals[b]);
    if (vals[a] > 0) gains[b].push(vals[a]);
  }
  let best = -Infinity;
  for (let c = 0; c < n; c++) {
    const g = gains[c].sort((x, y) => y - x);
    let sum = vals[c];
    for (let i = 0; i < Math.min(k, g.length); i++) sum += g[i];
    best = Math.max(best, sum);
  }
  return best;
};

module.exports = { maxStarSum };
