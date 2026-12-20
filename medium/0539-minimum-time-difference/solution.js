/**
 * @param {string[]} timePoints
 * @return {number}
 */
var findMinDifference = function (timePoints) {
  const day = 24 * 60;
  if (timePoints.length > day) return 0; // pigeonhole: some minute repeats
  const seen = new Uint8Array(day);
  for (const t of timePoints) {
    const m = parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(3), 10);
    if (seen[m]) return 0;
    seen[m] = 1;
  }
  // Walk the minutes in order; compare neighbours, then wrap last -> first.
  let first = -1;
  let prev = -1;
  let best = day;
  for (let m = 0; m < day; m++) {
    if (!seen[m]) continue;
    if (prev >= 0) best = Math.min(best, m - prev);
    else first = m;
    prev = m;
  }
  return Math.min(best, first + day - prev);
};

module.exports = { findMinDifference };
