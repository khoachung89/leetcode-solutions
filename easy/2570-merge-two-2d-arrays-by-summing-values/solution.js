/**
 * @param {number[][]} nums1
 * @param {number[][]} nums2
 * @return {number[][]}
 */
var mergeArrays = function (nums1, nums2) {
  let i = 0;
  let j = 0;
  const result = [];
  while (i < nums1.length || j < nums2.length) {
    if (j === nums2.length || (i < nums1.length && nums1[i][0] < nums2[j][0])) {
      result.push([nums1[i][0], nums1[i][1]]);
      i++;
    } else if (i === nums1.length || nums2[j][0] < nums1[i][0]) {
      result.push([nums2[j][0], nums2[j][1]]);
      j++;
    } else {
      result.push([nums1[i][0], nums1[i][1] + nums2[j][1]]);
      i++;
      j++;
    }
  }
  return result;
};

module.exports = { mergeArrays };
