/**
 * @param {number[][]} points
 * @return {number}
 */
var numberOfPairs = function (points) {
  // Left to right; on the same column, top to bottom.
  const pts = [...points].sort((p, q) => p[0] - q[0] || q[1] - p[1]);
  let pairs = 0;
  for (let i = 0; i < pts.length; i++) {
    const topY = pts[i][1];
    let highest = -Infinity; // highest y taken so far below topY, to the right of i
    for (let j = i + 1; j < pts.length; j++) {
      const y = pts[j][1];
      // j must not be above i, and must be above every earlier candidate,
      // otherwise that candidate would lie inside the rectangle.
      if (y <= topY && y > highest) {
        pairs++;
        highest = y;
        if (y === topY) break; // nothing further can fit above this one
      }
    }
  }
  return pairs;
};

module.exports = { numberOfPairs };
