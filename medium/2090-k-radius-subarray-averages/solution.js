/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var getAverages = function (nums, k) {
  const n = nums.length;
  const width = 2 * k + 1;
  const result = new Array(n).fill(-1);
  if (width > n) return result;
  let window = 0; // sum of nums[i - k .. i + k]; at most 1e10, exact in a double
  for (let i = 0; i < width; i++) window += nums[i];
  for (let i = k; i < n - k; i++) {
    if (i > k) window += nums[i + k] - nums[i - k - 1];
    result[i] = Math.floor(window / width);
  }
  return result;
};

module.exports = { getAverages };
