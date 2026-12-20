/**
 * @param {number[][]} darts
 * @param {number} r
 * @return {number}
 */
var numPoints = function (darts, r) {
  const n = darts.length;
  const eps = 1e-7;
  let best = 1; // a circle around any single dart holds it

  const count = (cx, cy) => {
    let c = 0;
    for (const [x, y] of darts) if (Math.hypot(x - cx, y - cy) <= r + eps) c++;
    return c;
  };

  for (let i = 0; i < n; i++) {
    const [x1, y1] = darts[i];
    for (let j = i + 1; j < n; j++) {
      const [x2, y2] = darts[j];
      const dx = x2 - x1, dy = y2 - y1;
      const d = Math.hypot(dx, dy);
      if (d === 0 || d > 2 * r) continue;
      // The two circles of radius r whose border passes through both darts.
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const h = Math.sqrt(Math.max(0, r * r - (d / 2) * (d / 2)));
      const ox = (-dy / d) * h, oy = (dx / d) * h;
      best = Math.max(best, count(mx + ox, my + oy), count(mx - ox, my - oy));
    }
  }
  return best;
};

module.exports = { numPoints };
