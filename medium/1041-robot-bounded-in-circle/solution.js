/**
 * @param {string} instructions
 * @return {boolean}
 */
var isRobotBounded = function (instructions) {
  let x = 0, y = 0;
  let dx = 0, dy = 1; // facing north
  for (const c of instructions) {
    if (c === "G") {
      x += dx;
      y += dy;
    } else if (c === "L") {
      [dx, dy] = [-dy, dx];
    } else {
      [dx, dy] = [dy, -dx];
    }
  }
  // Bounded iff back at the origin, or no longer facing north after one pass.
  return (x === 0 && y === 0) || !(dx === 0 && dy === 1);
};

module.exports = { isRobotBounded };
