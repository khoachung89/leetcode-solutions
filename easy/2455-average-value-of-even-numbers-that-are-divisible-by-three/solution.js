/**
 * @param {number[]} nums
 * @return {number}
 */
var averageValue = function (nums) {
  let total = 0, count = 0;
  for (const x of nums) {
    if (x % 6 === 0) {
      // even and divisible by 3 means divisible by 6
      total += x;
      count++;
    }
  }
  return count ? Math.floor(total / count) : 0;
};

module.exports = { averageValue };
