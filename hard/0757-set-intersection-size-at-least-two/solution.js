/**
 * @param {number[][]} intervals
 * @return {number}
 */
var intersectionSizeTwo = function (intervals) {
  // By right end ascending; for equal ends the narrower (larger start) first.
  const sorted = intervals.slice().sort((x, y) => x[1] - y[1] || y[0] - x[0]);
  let count = 0;
  let a = -1;
  let b = -1; // the two largest chosen points, a < b
  for (const [s, e] of sorted) {
    if (s > b) {
      count += 2; // none inside: take the two rightmost points
      a = e - 1;
      b = e;
    } else if (s > a) {
      count += 1; // only b inside: take e
      a = b;
      b = e;
    }
  }
  return count;
};

module.exports = { intersectionSizeTwo };
