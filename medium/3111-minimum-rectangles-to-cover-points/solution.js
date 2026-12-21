/**
 * @param {number[][]} points
 * @param {number} w
 * @return {number}
 */
var minRectanglesToCoverPoints = function (points, w) {
  const xs = Float64Array.from(points, (p) => p[0]).sort();
  let count = 0;
  let reach = -1; // right edge of the last rectangle placed
  for (const x of xs) {
    if (x > reach) {
      count++;
      reach = x + w;
    }
  }
  return count;
};

module.exports = { minRectanglesToCoverPoints };
