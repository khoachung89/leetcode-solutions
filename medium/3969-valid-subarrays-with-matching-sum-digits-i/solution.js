/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var countValidSubarrays = function (nums, x) {
  const n = nums.length;
  let count = 0;
  for (let left = 0; left < n; left++) {
    let total = 0; // at most 1.5e12, exact in a double
    for (let right = left; right < n; right++) {
      total += nums[right];
      if (total % 10 !== x) continue; // cheap test on the last digit first
      let first = total;
      while (first >= 10) first = Math.floor(first / 10);
      if (first === x) count++;
    }
  }
  return count;
};

module.exports = { countValidSubarrays };
