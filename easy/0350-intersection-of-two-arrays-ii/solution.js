/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function (nums1, nums2) {
  if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1]; // count the shorter array
  const count = new Map();
  for (const x of nums1) count.set(x, (count.get(x) || 0) + 1);
  const ans = [];
  for (const x of nums2) {
    const c = count.get(x) || 0;
    if (c > 0) {
      ans.push(x);
      count.set(x, c - 1); // use up one copy
    }
  }
  return ans;
};

module.exports = { intersect };
