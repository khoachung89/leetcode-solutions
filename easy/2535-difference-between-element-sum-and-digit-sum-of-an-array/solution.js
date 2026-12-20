/**
 * @param {number[]} nums
 * @return {number}
 */
var differenceOfSum = function (nums) {
  let elementSum = 0, digitSum = 0;
  for (let x of nums) {
    elementSum += x;
    while (x > 0) {
      digitSum += x % 10;
      x = Math.floor(x / 10);
    }
  }
  // a number is never smaller than the sum of its digits
  return elementSum - digitSum;
};

module.exports = { differenceOfSum };
