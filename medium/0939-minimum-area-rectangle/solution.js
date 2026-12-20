/**
 * @param {number[][]} points
 * @return {number}
 */
var minAreaRect = function (points) {
  const KEY = 40001; // coordinates are below this, so x * KEY + y is unique
  const seen = new Set(points.map(([x, y]) => x * KEY + y));
  let best = 0;
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = points[i];
    for (let j = i + 1; j < n; j++) {
      const [x2, y2] = points[j];
      if (x1 === x2 || y1 === y2) continue; // not opposite corners of an axis-aligned rectangle
      const area = Math.abs(x1 - x2) * Math.abs(y1 - y2);
      if ((best === 0 || area < best) && seen.has(x1 * KEY + y2) && seen.has(x2 * KEY + y1)) best = area;
    }
  }
  return best;
};

module.exports = { minAreaRect };
