/**
 * @param {number[]} nums
 * @return {number}
 */
var countAlternatingSubarrays = function (nums) {
  let total = 0;
  let run = 0; // length of the alternating run ending here = subarrays ending here
  for (let i = 0; i < nums.length; i++) {
    run = i > 0 && nums[i] !== nums[i - 1] ? run + 1 : 1;
    total += run;
  }
  return total;
};

module.exports = { countAlternatingSubarrays };
