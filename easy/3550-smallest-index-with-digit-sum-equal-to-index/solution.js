/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestIndex = function (nums) {
  for (let i = 0; i < nums.length; i++) {
    let x = nums[i], s = 0;
    while (x > 0) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    if (s === i) return i;
  }
  return -1;
};

module.exports = { smallestIndex };
