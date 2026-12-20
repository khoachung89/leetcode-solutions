/**
 * @param {number[][]} intervals
 * @return {number}
 */
var removeCoveredIntervals = function (intervals) {
  // Start ascending; for equal starts the longest first, so it covers the shorter ones.
  const sorted = [...intervals].sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let kept = 0;
  let maxEnd = -1; // furthest end among the intervals seen so far
  for (const [, end] of sorted) {
    if (end > maxEnd) {
      // not covered by any earlier interval
      kept++;
      maxEnd = end;
    }
  }
  return kept;
};

module.exports = { removeCoveredIntervals };
