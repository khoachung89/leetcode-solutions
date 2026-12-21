/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumArrayLength = function (nums) {
  const m = nums.reduce((a, b) => Math.min(a, b));
  // some v % m is a new, smaller value that wipes out everything else
  if (nums.some((v) => v % m !== 0)) return 1;
  const count = nums.filter((v) => v === m).length;
  return Math.ceil(count / 2);
};

module.exports = { minimumArrayLength };
