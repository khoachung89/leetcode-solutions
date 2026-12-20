/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfSquares = function (nums) {
  const n = nums.length;
  let total = 0;
  // positions are 1-based: position i is special when it divides n
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) total += nums[i - 1] * nums[i - 1];
  }
  return total;
};

module.exports = { sumOfSquares };
