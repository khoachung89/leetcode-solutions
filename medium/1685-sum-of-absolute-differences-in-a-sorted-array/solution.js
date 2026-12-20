/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getSumAbsoluteDifferences = function (nums) {
  const n = nums.length;
  let total = 0;
  for (const x of nums) total += x;
  let left = 0; // sum of nums[0..i-1]
  const res = new Array(n);
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    const right = total - left - x; // sum of nums[i+1..n-1]
    res[i] = x * i - left + right - x * (n - 1 - i);
    left += x;
  }
  return res;
};

module.exports = { getSumAbsoluteDifferences };
