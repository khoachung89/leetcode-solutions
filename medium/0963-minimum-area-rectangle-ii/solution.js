/**
 * @param {number[][]} points
 * @return {number}
 */
var minAreaFreeRect = function (points) {
  // Two segments are the diagonals of a rectangle exactly when they share
  // their midpoint and have the same length. Group point pairs by that.
  const groups = new Map(); // "x1+x2,y1+y2,length^2" -> pairs
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = points[i];
    for (let j = i + 1; j < n; j++) {
      const [x2, y2] = points[j];
      const key = `${x1 + x2},${y1 + y2},${(x1 - x2) ** 2 + (y1 - y2) ** 2}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push([i, j]);
    }
  }

  let best = Infinity;
  for (const pairs of groups.values()) {
    for (let a = 0; a < pairs.length; a++) {
      const [p, q] = pairs[a];
      const [px, py] = points[p];
      for (let b = a + 1; b < pairs.length; b++) {
        const [r, s] = pairs[b];
        // Rectangle p, r, q, s: sides p-r and p-s.
        const side1 = Math.hypot(points[r][0] - px, points[r][1] - py);
        const side2 = Math.hypot(points[s][0] - px, points[s][1] - py);
        best = Math.min(best, side1 * side2);
      }
    }
  }
  return best === Infinity ? 0 : best;
};

module.exports = { minAreaFreeRect };
