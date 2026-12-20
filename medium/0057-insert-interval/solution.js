/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function (intervals, newInterval) {
  const result = [];
  let [start, end] = newInterval;
  const n = intervals.length;
  let i = 0;
  // 1. Intervals that end before the new one starts stay as they are.
  while (i < n && intervals[i][1] < start) result.push(intervals[i++]);
  // 2. Intervals that overlap the new one are absorbed into it.
  while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  result.push([start, end]);
  // 3. Intervals that start after it are copied unchanged.
  while (i < n) result.push(intervals[i++]);
  return result;
};

module.exports = { insert };
