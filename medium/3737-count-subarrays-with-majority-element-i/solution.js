/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var countMajoritySubarrays = function (nums, target) {
  const n = nums.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let hits = 0;
    for (let j = i; j < n; j++) {
      if (nums[j] === target) hits++;
      // majority: strictly more than half of the j - i + 1 elements
      if (2 * hits > j - i + 1) ans++;
    }
  }
  return ans;
};

module.exports = { countMajoritySubarrays };
