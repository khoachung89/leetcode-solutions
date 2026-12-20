const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function (points) {
  const n = points.length;
  if (n <= 2) return n;
  let best = 0;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = points[i];
    const slopes = new Map(); // reduced direction -> number of later points in that direction
    for (let j = i + 1; j < n; j++) {
      let dx = points[j][0] - x1;
      let dy = points[j][1] - y1;
      const g = gcd(dx, dy);
      dx /= g;
      dy /= g;
      // one canonical sign per direction: dx > 0, or dx == 0 and dy > 0
      if (dx < 0 || (dx === 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
      }
      const key = dx + "," + dy;
      const count = (slopes.get(key) || 0) + 1;
      slopes.set(key, count);
      best = Math.max(best, count + 1); // + 1 for point i itself
    }
  }
  return best;
};

module.exports = { maxPoints };
