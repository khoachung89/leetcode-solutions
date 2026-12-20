/**
 * @param {number} radius
 * @param {number} xCenter
 * @param {number} yCenter
 * @param {number} x1
 * @param {number} y1
 * @param {number} x2
 * @param {number} y2
 * @return {boolean}
 */
var checkOverlap = function (radius, xCenter, yCenter, x1, y1, x2, y2) {
  // The rectangle point closest to the centre: clamp each coordinate into the rectangle.
  const nx = Math.min(Math.max(xCenter, x1), x2);
  const ny = Math.min(Math.max(yCenter, y1), y2);
  const dx = nx - xCenter;
  const dy = ny - yCenter;
  return dx * dx + dy * dy <= radius * radius;
};

module.exports = { checkOverlap };
