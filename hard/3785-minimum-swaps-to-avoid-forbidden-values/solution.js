/**
 * @param {number[]} nums
 * @param {number[]} forbidden
 * @return {number}
 */
var minSwaps = function (nums, forbidden) {
  const n = nums.length;
  const count = new Map(); // value -> occurrences in nums plus occurrences in forbidden
  for (const v of nums) count.set(v, (count.get(v) || 0) + 1);
  for (const v of forbidden) count.set(v, (count.get(v) || 0) + 1);
  // a value placed k times needs k positions that do not forbid it
  for (const c of count.values()) if (c > n) return -1;
  const bad = new Map(); // value -> positions where nums[i] == forbidden[i] == value
  let total = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] === forbidden[i]) {
      bad.set(nums[i], (bad.get(nums[i]) || 0) + 1);
      total++;
    }
  }
  let largest = 0;
  for (const c of bad.values()) largest = Math.max(largest, c);
  return Math.max(Math.ceil(total / 2), largest);
};

module.exports = { minSwaps };
