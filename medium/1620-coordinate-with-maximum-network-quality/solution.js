/**
 * @param {number[][]} towers
 * @param {number} radius
 * @return {number[]}
 */
var bestCoordinate = function (towers, radius) {
  let maxX = 0, maxY = 0;
  for (const [x, y] of towers) {
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  const r2 = radius * radius;
  let best = [0, 0], bestQ = 0;
  // x then y increasing: the first strict improvement is the smallest point
  for (let x = 0; x <= maxX; x++) {
    for (let y = 0; y <= maxY; y++) {
      let q = 0;
      for (const [tx, ty, tq] of towers) {
        const d2 = (tx - x) * (tx - x) + (ty - y) * (ty - y);
        if (d2 <= r2) q += Math.floor(tq / (1 + Math.sqrt(d2)));
      }
      if (q > bestQ) {
        bestQ = q;
        best = [x, y];
      }
    }
  }
  return best;
};

module.exports = { bestCoordinate };
