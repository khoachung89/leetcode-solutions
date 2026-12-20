/**
 * @param {number[][]} points
 * @param {number} angle
 * @param {number[]} location
 * @return {number}
 */
var visiblePoints = function (points, angle, location) {
  const [lx, ly] = location;
  let same = 0; // points standing on the observer are always visible
  const angles = [];
  for (const [x, y] of points) {
    if (x === lx && y === ly) same++;
    else angles.push((Math.atan2(y - ly, x - lx) * 180) / Math.PI);
  }
  angles.sort((a, b) => a - b);
  // Unroll the circle: a second copy shifted by 360 lets a window wrap past 180 degrees.
  const m = angles.length;
  for (let i = 0; i < m; i++) angles.push(angles[i] + 360);
  let best = 0;
  let left = 0;
  const eps = 1e-9;
  for (let right = 0; right < angles.length; right++) {
    while (angles[right] - angles[left] > angle + eps) left++;
    best = Math.max(best, right - left + 1);
  }
  // A window never holds more than the real number of points (each copy spans 360 > angle).
  return same + Math.min(best, m);
};

module.exports = { visiblePoints };
