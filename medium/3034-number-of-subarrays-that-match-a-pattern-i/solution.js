/**
 * @param {number[]} nums
 * @param {number[]} pattern
 * @return {number}
 */
var countMatchingSubarrays = function (nums, pattern) {
  const m = pattern.length;
  let count = 0;
  for (let start = 0; start + m < nums.length; start++) {
    let ok = true;
    for (let k = 0; k < m && ok; k++) {
      const s = Math.sign(nums[start + k + 1] - nums[start + k]);
      if (s !== pattern[k]) ok = false;
    }
    if (ok) count++;
  }
  return count;
};

module.exports = { countMatchingSubarrays };
