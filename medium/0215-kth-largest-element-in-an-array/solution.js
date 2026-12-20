/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findKthLargest = function (nums, k) {
  const target = nums.length - k; // index of the answer in ascending order
  let lo = 0;
  let hi = nums.length - 1;
  for (;;) {
    const pivot = nums[lo + Math.floor(Math.random() * (hi - lo + 1))];
    // three-way partition of nums[lo..hi]: < pivot | == pivot | > pivot
    let lt = lo;
    let i = lo;
    let gt = hi;
    while (i <= gt) {
      if (nums[i] < pivot) {
        [nums[lt], nums[i]] = [nums[i], nums[lt]];
        lt++;
        i++;
      } else if (nums[i] > pivot) {
        [nums[i], nums[gt]] = [nums[gt], nums[i]];
        gt--;
      } else {
        i++;
      }
    }
    if (target < lt) hi = lt - 1;
    else if (target > gt) lo = gt + 1;
    else return pivot;
  }
};

module.exports = { findKthLargest };
