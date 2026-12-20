/**
 * @param {number[][]} points
 * @param {number[][]} queries
 * @return {number[]}
 */
var countPoints = function (points, queries) {
  return queries.map(([cx, cy, r]) => {
    const r2 = r * r;
    let count = 0;
    for (const [x, y] of points) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r2) count++; // compare squared distances, no sqrt
    }
    return count;
  });
};

module.exports = { countPoints };
