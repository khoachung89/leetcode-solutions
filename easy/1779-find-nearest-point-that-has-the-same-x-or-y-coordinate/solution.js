/**
 * @param {number} x
 * @param {number} y
 * @param {number[][]} points
 * @return {number}
 */
var nearestValidPoint = function (x, y, points) {
  let bestIdx = -1, bestDist = Infinity;
  for (let i = 0; i < points.length; i++) {
    const [px, py] = points[i];
    if (px === x || py === y) {
      const d = Math.abs(px - x) + Math.abs(py - y);
      if (d < bestDist) { // strict: the earlier index wins ties
        bestIdx = i;
        bestDist = d;
      }
    }
  }
  return bestIdx;
};

module.exports = { nearestValidPoint };
