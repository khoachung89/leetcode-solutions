/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @return {number}
 */
var minCost = function (nums, cost) {
  // The cost as a function of the target is convex and piecewise linear;
  // its minimum is at a weighted median of nums with weights cost.
  const idx = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b]);
  let total = 0;
  for (const c of cost) total += c;
  let acc = 0;
  let target = nums[idx[idx.length - 1]];
  for (const i of idx) {
    acc += cost[i];
    if (2 * acc >= total) {
      target = nums[i];
      break;
    }
  }
  let answer = 0;
  for (let i = 0; i < nums.length; i++) answer += Math.abs(nums[i] - target) * cost[i];
  return answer;
};

module.exports = { minCost };
