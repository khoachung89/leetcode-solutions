/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minimumOperations = function (nums, target) {
  let res = 0, prev = 0;
  for (let i = 0; i < nums.length; i++) {
    const d = target[i] - nums[i];
    if ((d > 0 && prev > 0) || (d < 0 && prev < 0)) {
      // same direction as before: the earlier operations extend, pay only the rise
      res += Math.max(0, Math.abs(d) - Math.abs(prev));
    } else {
      res += Math.abs(d);
    }
    prev = d;
  }
  return res;
};

module.exports = { minimumOperations };
