/**
 * @param {number[][]} points
 * @return {number}
 */
var maxRectangleArea = function (points) {
  const pts = new Set(points.map(([x, y]) => x + "," + y));
  let best = -1;
  for (const [x1, y1] of points) {
    for (const [x2, y2] of points) {
      if (x1 >= x2 || y1 >= y2) continue;
      if (!pts.has(x1 + "," + y2) || !pts.has(x2 + "," + y1)) continue;
      let inside = 0;
      for (const [x, y] of points) {
        if (x1 <= x && x <= x2 && y1 <= y && y <= y2) inside++;
      }
      if (inside === 4) best = Math.max(best, (x2 - x1) * (y2 - y1));
    }
  }
  return best;
};

module.exports = { maxRectangleArea };
