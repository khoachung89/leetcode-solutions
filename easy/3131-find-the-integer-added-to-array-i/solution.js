/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var addedInteger = function (nums1, nums2) {
  // adding x shifts every value, so it shifts the minimum too
  return Math.min(...nums2) - Math.min(...nums1);
};

module.exports = { addedInteger };
