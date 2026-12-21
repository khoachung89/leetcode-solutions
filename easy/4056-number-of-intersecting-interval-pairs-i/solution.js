/**
 * @param {number[][]} intervals
 * @return {number}
 */
var countIntersectingIntervals = function (intervals) {
  const n = intervals.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    const [a, b] = intervals[i];
    for (let j = i + 1; j < n; j++) {
      const [c, d] = intervals[j];
      // closed intervals share a point iff the later start is not after the earlier end
      if (Math.max(a, c) <= Math.min(b, d)) count++;
    }
  }
  return count;
};

module.exports = { countIntersectingIntervals };
