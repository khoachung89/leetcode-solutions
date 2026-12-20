/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function (nums1, nums2) {
  const seen = new Set(nums1);
  const ans = [];
  for (const x of nums2) {
    if (seen.has(x)) {
      ans.push(x);
      seen.delete(x); // report each common value only once
    }
  }
  return ans;
};

module.exports = { intersection };
