/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[]}
 */
var kWeakestRows = function (mat, k) {
  const soldiers = (row) => {
    let lo = 0, hi = row.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (row[mid] === 1) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const counts = mat.map(soldiers);
  const order = mat.map((_, i) => i);
  order.sort((a, b) => counts[a] - counts[b] || a - b);
  return order.slice(0, k);
};

module.exports = { kWeakestRows };
