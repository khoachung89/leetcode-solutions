/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var minCost = function (nums, queries) {
  const n = nums.length;
  // closest[i]: the adjacent index with the smaller gap (ties go to i - 1)
  const closest = new Array(n);
  for (let i = 0; i < n; i++) {
    if (i === 0) closest[i] = 1;
    else if (i === n - 1) closest[i] = n - 2;
    else closest[i] = nums[i] - nums[i - 1] <= nums[i + 1] - nums[i] ? i - 1 : i + 1;
  }
  // right / left: prefix costs of crossing each gap to the right / to the left
  const right = new Array(n).fill(0);
  const left = new Array(n).fill(0);
  for (let i = 0; i + 1 < n; i++) {
    const gap = nums[i + 1] - nums[i];
    right[i + 1] = right[i] + (closest[i] === i + 1 ? 1 : gap);
    left[i + 1] = left[i] + (closest[i + 1] === i ? 1 : gap);
  }
  return queries.map(([l, r]) => (l <= r ? right[r] - right[l] : left[l] - left[r]));
};

module.exports = { minCost };
