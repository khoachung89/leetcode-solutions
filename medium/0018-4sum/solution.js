/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[][]}
 */
var fourSum = function (nums, target) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  const result = [];
  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // same first value as before
    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue; // same second value as before
      let lo = j + 1;
      let hi = n - 1;
      while (lo < hi) {
        // sums stay below 2^53, so plain numbers are exact
        const total = nums[i] + nums[j] + nums[lo] + nums[hi];
        if (total < target) lo++;
        else if (total > target) hi--;
        else {
          result.push([nums[i], nums[j], nums[lo], nums[hi]]);
          lo++;
          hi--;
          while (lo < hi && nums[lo] === nums[lo - 1]) lo++; // skip duplicate third values
        }
      }
    }
  }
  return result;
};

module.exports = { fourSum };
