/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @return {number}
 */
var maxBuilding = function (n, restrictions) {
  const r = [[1, 0], ...restrictions.map((x) => [x[0], x[1]])];
  r.sort((a, b) => a[0] - b[0]);
  if (r[r.length - 1][0] !== n) r.push([n, n - 1]); // the last building is limited only by the slope
  // Tighten every limit using its left neighbour, then its right neighbour.
  for (let i = 1; i < r.length; i++) {
    r[i][1] = Math.min(r[i][1], r[i - 1][1] + r[i][0] - r[i - 1][0]);
  }
  for (let i = r.length - 2; i >= 0; i--) {
    r[i][1] = Math.min(r[i][1], r[i + 1][1] + r[i + 1][0] - r[i][0]);
  }
  let best = 0;
  for (let i = 1; i < r.length; i++) {
    const d = r[i][0] - r[i - 1][0];
    // Climb from both ends until the two slopes meet.
    best = Math.max(best, Math.floor((r[i - 1][1] + r[i][1] + d) / 2));
  }
  return best;
};

module.exports = { maxBuilding };
