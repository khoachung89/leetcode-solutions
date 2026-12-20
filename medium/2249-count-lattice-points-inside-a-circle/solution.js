/**
 * @param {number[][]} circles
 * @return {number}
 */
var countLatticePoints = function (circles) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const [x, y, r] of circles) {
    minX = Math.min(minX, x - r); maxX = Math.max(maxX, x + r);
    minY = Math.min(minY, y - r); maxY = Math.max(maxY, y + r);
  }
  let count = 0;
  for (let px = minX; px <= maxX; px++) {
    for (let py = minY; py <= maxY; py++) {
      for (const [x, y, r] of circles) {
        if ((px - x) * (px - x) + (py - y) * (py - y) <= r * r) { count++; break; }
      }
    }
  }
  return count;
};

module.exports = { countLatticePoints };
