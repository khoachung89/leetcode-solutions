/**
 * @param {number[]} nums
 * @return {number}
 */
var countDominantElements = function (nums) {
  const n = nums.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    let sum = 0, cnt = 0;
    if (i > 0) { sum += nums[i - 1]; cnt++; }
    if (i + 1 < n) { sum += nums[i + 1]; cnt++; }
    if (nums[i] * cnt >= sum) count++;
  }
  return count;
};

module.exports = { countDominantElements };
