/**
 * @param {number[]} nums
 * @return {number[]}
 */
var leftRightDifference = function (nums) {
  let right = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  const answer = [];
  for (const x of nums) {
    right -= x;
    answer.push(Math.abs(left - right));
    left += x;
  }
  return answer;
};

module.exports = { leftRightDifference };
