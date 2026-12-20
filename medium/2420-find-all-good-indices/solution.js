/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var goodIndices = function (nums, k) {
  const n = nums.length;
  // dec[i]: length of the non-increasing run that ends at i
  const dec = new Array(n).fill(1);
  for (let i = 1; i < n; i++) if (nums[i] <= nums[i - 1]) dec[i] = dec[i - 1] + 1;
  // inc[i]: length of the non-decreasing run that starts at i
  const inc = new Array(n).fill(1);
  for (let i = n - 2; i >= 0; i--) if (nums[i] <= nums[i + 1]) inc[i] = inc[i + 1] + 1;
  const result = [];
  for (let i = k; i < n - k; i++) {
    if (dec[i - 1] >= k && inc[i + 1] >= k) result.push(i);
  }
  return result;
};

module.exports = { goodIndices };
