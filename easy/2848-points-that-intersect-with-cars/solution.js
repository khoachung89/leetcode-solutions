/**
 * @param {number[][]} nums
 * @return {number}
 */
var numberOfPoints = function (nums) {
  let top = 0;
  for (const [, end] of nums) top = Math.max(top, end);
  const diff = new Array(top + 2).fill(0); // difference array over the points
  for (const [start, end] of nums) {
    diff[start]++;
    diff[end + 1]--;
  }
  let covered = 0;
  let running = 0;
  for (let p = 0; p <= top; p++) {
    running += diff[p];
    if (running > 0) covered++;
  }
  return covered;
};

module.exports = { numberOfPoints };
