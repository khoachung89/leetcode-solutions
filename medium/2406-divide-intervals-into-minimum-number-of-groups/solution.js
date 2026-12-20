/**
 * @param {number[][]} intervals
 * @return {number}
 */
var minGroups = function (intervals) {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);
  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let groups = 0;
  let j = 0; // ends[j] is the earliest end not yet reused
  for (const s of starts) {
    if (ends[j] < s) j++; // that group is free again: reuse it
    else groups++;
  }
  return groups;
};

module.exports = { minGroups };
