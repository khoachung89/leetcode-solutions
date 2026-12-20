/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function (intervals) {
  intervals.sort((a, b) => a[1] - b[1]); // earliest end first
  let kept = 0;
  let lastEnd = -Infinity;
  for (const [start, end] of intervals) {
    if (start >= lastEnd) {
      // touching at a point is allowed
      kept++;
      lastEnd = end;
    }
  }
  return intervals.length - kept;
};

module.exports = { eraseOverlapIntervals };
