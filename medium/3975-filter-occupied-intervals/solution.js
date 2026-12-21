/**
 * @param {number[][]} occupiedIntervals
 * @param {number} freeStart
 * @param {number} freeEnd
 * @return {number[][]}
 */
var filterOccupiedIntervals = function (occupiedIntervals, freeStart, freeEnd) {
  const sorted = occupiedIntervals.map((p) => [p[0], p[1]]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const merged = [];
  for (const [a, b] of sorted) {
    const last = merged[merged.length - 1];
    if (last && a <= last[1] + 1) last[1] = Math.max(last[1], b); // overlapping or touching
    else merged.push([a, b]);
  }
  const result = [];
  for (const [a, b] of merged) {
    if (a < freeStart) result.push([a, Math.min(b, freeStart - 1)]); // left of the free window
    if (b > freeEnd) result.push([Math.max(a, freeEnd + 1), b]); // right of the free window
  }
  return result;
};

module.exports = { filterOccupiedIntervals };
