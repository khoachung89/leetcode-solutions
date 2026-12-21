/**
 * @param {number[]} positions
 * @param {number[]} revenue
 * @param {number} gap
 * @param {number} boost
 * @return {number}
 */
var maxRevenue = function (positions, revenue, gap, boost) {
  const n = positions.length;
  // First index whose position is >= x (or > x when strict).
  const lowerBound = (x, strict) => {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (strict ? positions[mid] <= x : positions[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  // left[i]: best normal plan using only cities 0..i-1; right[i]: only cities i..n-1.
  const left = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    const p = lowerBound(positions[i] - gap, true);
    left[i + 1] = Math.max(left[i], revenue[i] + left[p]);
  }
  const right = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const q = lowerBound(positions[i] + gap, false);
    right[i] = Math.max(right[i + 1], revenue[i] + right[q]);
  }
  let best = left[n];
  for (let d = 0; d < n; d++) {
    const lo = lowerBound(positions[d] - 2 * gap, true);
    const hi = lowerBound(positions[d] + 2 * gap, false);
    best = Math.max(best, boost * revenue[d] + left[lo] + right[hi]);
  }
  return best;
};

module.exports = { maxRevenue };
