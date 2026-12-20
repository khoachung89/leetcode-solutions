/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  const result = [];
  for (let i = 0; i < n - 2; i++) {
    if (nums[i] > 0) break; // smallest value is positive: no more zero sums
    if (i > 0 && nums[i] === nums[i - 1]) continue; // same anchor as before
    let lo = i + 1;
    let hi = n - 1;
    while (lo < hi) {
      const total = nums[i] + nums[lo] + nums[hi];
      if (total < 0) lo++;
      else if (total > 0) hi--;
      else {
        result.push([nums[i], nums[lo], nums[hi]]);
        lo++;
        hi--;
        while (lo < hi && nums[lo] === nums[lo - 1]) lo++; // skip duplicate middle values
      }
    }
  }
  return result;
};

module.exports = { threeSum };
