/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maximumSetSize = function (nums1, nums2) {
  const half = nums1.length / 2;
  const s1 = new Set(nums1), s2 = new Set(nums2);
  let common = 0;
  for (const v of s1) if (s2.has(v)) common++;
  const only1 = Math.min(s1.size - common, half); // values only nums1 can contribute
  const only2 = Math.min(s2.size - common, half); // values only nums2 can contribute
  // the shared values fill whatever room is left
  return Math.min(only1 + only2 + common, 2 * half);
};

module.exports = { maximumSetSize };
