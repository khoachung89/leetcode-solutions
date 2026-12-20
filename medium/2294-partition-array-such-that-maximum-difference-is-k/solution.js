/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var partitionArray = function (nums, k) {
  const a = nums.slice().sort((x, y) => x - y);
  let groups = 0;
  let start = 0; // smallest value of the current group
  for (let i = 0; i < a.length; i++) {
    if (i === 0 || a[i] - start > k) {
      groups++;
      start = a[i];
    }
  }
  return groups;
};

module.exports = { partitionArray };
