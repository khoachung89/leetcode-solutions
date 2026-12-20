/**
 * @param {number[]} arr
 * @return {number}
 */
var peakIndexInMountainArray = function (arr) {
  let lo = 0;
  let hi = arr.length - 1;
  // invariant: the peak lies in [lo, hi]
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < arr[mid + 1]) lo = mid + 1; // still climbing: the peak is to the right
    else hi = mid; // descending (or at the peak): the peak is mid or to the left
  }
  return lo;
};

module.exports = { peakIndexInMountainArray };
