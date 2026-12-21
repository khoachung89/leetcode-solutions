/**
 * @param {number[]} nums
 * @return {number}
 */
var centeredSubarrays = function (nums) {
  const n = nums.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    const values = new Set();
    let total = 0;
    for (let j = i; j < n; j++) {
      values.add(nums[j]);
      total += nums[j];
      if (values.has(total)) count++;
    }
  }
  return count;
};

module.exports = { centeredSubarrays };
