/**
 * @param {number[][]} points
 * @return {number}
 */
var findMinArrowShots = function (points) {
  // Greedy: shoot at the earliest end; it bursts every balloon that has started by then.
  points.sort((a, b) => a[1] - b[1]);
  let arrows = 0;
  let arrowX = -Infinity;
  for (const [start, end] of points) {
    if (start > arrowX) {
      arrows++;
      arrowX = end; // this balloon is not hit yet: a new arrow at its end
    }
  }
  return arrows;
};

module.exports = { findMinArrowShots };
