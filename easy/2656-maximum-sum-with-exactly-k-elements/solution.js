/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximizeSum = function (nums, k) {
  const m = Math.max(...nums);
  // picks are m, m + 1, ..., m + k - 1
  return m * k + (k * (k - 1)) / 2;
};

module.exports = { maximizeSum };
