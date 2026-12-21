/**
 * @param {number} days
 * @param {number[][]} meetings
 * @return {number}
 */
var countDays = function (days, meetings) {
  meetings.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let covered = 0;
  let curStart = 0, curEnd = -1; // current merged block (empty at first)
  for (const [s, e] of meetings) {
    if (s > curEnd) {
      covered += curEnd - curStart + 1; // close the previous block
      curStart = s;
      curEnd = e;
    } else {
      curEnd = Math.max(curEnd, e);
    }
  }
  covered += curEnd - curStart + 1;
  return days - covered;
};

module.exports = { countDays };
