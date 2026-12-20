/**
 * // This is the MountainArray's API interface (the test harness passes one in, as LeetCode does).
 * function MountainArray() {
 *     @param {number} index
 *     @return {number}
 *     this.get = function(index) { ... };  // at most 100 calls
 *     @return {number}
 *     this.length = function() { ... };
 * };
 */

/**
 * @param {number} target
 * @param {MountainArray} mountainArr
 * @return {number}
 */
var findInMountainArray = function (target, mountainArr) {
  const n = mountainArr.length();
  // 1. the peak: first index whose next element is smaller
  let lo = 0;
  let hi = n - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (mountainArr.get(mid) < mountainArr.get(mid + 1)) lo = mid + 1; // still climbing
    else hi = mid;
  }
  const peak = lo;
  const search = (lo, hi, rising) => {
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const v = mountainArr.get(mid);
      if (v === target) return mid;
      if (v < target === rising) lo = mid + 1;
      else hi = mid - 1;
    }
    return -1;
  };
  // 2. the rising side first, because it holds the smaller index
  const i = search(0, peak, true);
  return i !== -1 ? i : search(peak + 1, n - 1, false);
};

module.exports = { findInMountainArray };
