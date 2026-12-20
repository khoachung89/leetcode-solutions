/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function (nums, target) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  let best = nums[0] + nums[1] + nums[2];
  for (let i = 0; i < n - 2; i++) {
    let lo = i + 1;
    let hi = n - 1;
    while (lo < hi) {
      const total = nums[i] + nums[lo] + nums[hi];
      if (Math.abs(total - target) < Math.abs(best - target)) best = total;
      if (total < target) lo++;
      else if (total > target) hi--;
      else return total; // exact hit cannot be beaten
    }
  }
  return best;
};

module.exports = { threeSumClosest };
