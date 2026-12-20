/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNonDuplicate = function (nums) {
  // Search over even indices only. Before the single element every pair
  // starts at an even index (nums[i] === nums[i + 1]); from it on, that breaks.
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    let mid = (lo + hi) >> 1;
    if (mid % 2 === 1) mid--;
    if (nums[mid] === nums[mid + 1]) lo = mid + 2; // pairs intact: go right
    else hi = mid; // pairing broken: answer at mid or to its left
  }
  return nums[lo];
};

module.exports = { singleNonDuplicate };
