/**
 * @param {number[]} nums
 * @return {number}
 */
var minimizeSum = function (nums) {
  const a = nums.slice().sort((x, y) => x - y);
  const n = a.length;
  // Changing two values = dropping two of the extremes (they can copy a kept value).
  // Drop both largest, both smallest, or one of each.
  return Math.min(a[n - 3] - a[0], a[n - 1] - a[2], a[n - 2] - a[1]);
};

module.exports = { minimizeSum };
