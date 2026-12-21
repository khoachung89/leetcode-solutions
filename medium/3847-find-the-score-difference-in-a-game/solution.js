/**
 * @param {number[]} nums
 * @return {number}
 */
var scoreDifference = function (nums) {
  let firstActive = true, diff = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 1) firstActive = !firstActive;
    if (i % 6 === 5) firstActive = !firstActive;
    diff += firstActive ? nums[i] : -nums[i];
  }
  return diff;
};

module.exports = { scoreDifference };
