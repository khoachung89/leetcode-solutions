/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfBeauties = function (nums) {
  const n = nums.length;
  const suffixMin = new Array(n);
  suffixMin[n - 1] = nums[n - 1];
  for (let i = n - 2; i >= 0; i--) suffixMin[i] = Math.min(nums[i], suffixMin[i + 1]);
  let total = 0;
  let prefixMax = nums[0];
  for (let i = 1; i < n - 1; i++) {
    if (prefixMax < nums[i] && nums[i] < suffixMin[i + 1]) total += 2;
    else if (nums[i - 1] < nums[i] && nums[i] < nums[i + 1]) total += 1;
    prefixMax = Math.max(prefixMax, nums[i]);
  }
  return total;
};

module.exports = { sumOfBeauties };
