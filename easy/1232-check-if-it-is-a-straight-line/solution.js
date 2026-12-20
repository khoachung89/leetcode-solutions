/**
 * @param {number[][]} coordinates
 * @return {boolean}
 */
var checkStraightLine = function (coordinates) {
  const [x0, y0] = coordinates[0];
  const dx = coordinates[1][0] - x0;
  const dy = coordinates[1][1] - y0;
  for (let i = 2; i < coordinates.length; i++) {
    const [x, y] = coordinates[i];
    // cross product of (dx, dy) and (x - x0, y - y0) must be zero
    if (dx * (y - y0) !== dy * (x - x0)) return false;
  }
  return true;
};

module.exports = { checkStraightLine };
