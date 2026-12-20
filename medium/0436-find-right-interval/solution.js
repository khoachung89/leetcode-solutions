/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var findRightInterval = function (intervals) {
  const n = intervals.length;
  // starts are unique, so sort indices by start and binary search them
  const order = [...Array(n).keys()].sort((a, b) => intervals[a][0] - intervals[b][0]);
  const result = [];
  for (const [, end] of intervals) {
    let lo = 0;
    let hi = n; // first position whose start >= end
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (intervals[order[mid]][0] < end) lo = mid + 1;
      else hi = mid;
    }
    result.push(lo < n ? order[lo] : -1);
  }
  return result;
};

module.exports = { findRightInterval };
