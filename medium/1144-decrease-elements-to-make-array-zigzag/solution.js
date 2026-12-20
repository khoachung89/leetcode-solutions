/**
 * @param {number[]} nums
 * @return {number}
 */
var movesToMakeZigzag = function (nums) {
  const n = nums.length;
  const cost = [0, 0];
  for (let i = 0; i < n; i++) {
    const left = i > 0 ? nums[i - 1] : Infinity;
    const right = i + 1 < n ? nums[i + 1] : Infinity;
    const need = nums[i] - Math.min(left, right) + 1;
    if (need > 0) cost[i % 2] += need;
  }
  return Math.min(cost[0], cost[1]);
};

module.exports = { movesToMakeZigzag };
