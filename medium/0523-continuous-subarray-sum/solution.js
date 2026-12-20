/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var checkSubarraySum = function (nums, k) {
  // Earliest prefix length for each remainder; the empty prefix has remainder 0.
  const first = new Map([[0, 0]]);
  let rem = 0;
  for (let i = 1; i <= nums.length; i++) {
    rem = (rem + nums[i - 1]) % k;
    if (first.has(rem)) {
      if (i - first.get(rem) >= 2) return true; // subarray of length >= 2
    } else {
      first.set(rem, i);
    }
  }
  return false;
};

module.exports = { checkSubarraySum };
