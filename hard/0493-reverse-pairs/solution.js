/**
 * @param {number[]} nums
 * @return {number}
 */
var reversePairs = function (nums) {
  const a = nums.slice();
  const buf = new Array(a.length);
  // sorts a[lo..hi) and returns the pairs inside it
  const sortCount = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sortCount(lo, mid) + sortCount(mid, hi);
    let j = mid;
    for (let i = lo; i < mid; i++) {
      // both halves sorted: j only moves forward (2 * a[j] stays exact in a double)
      while (j < hi && a[i] > 2 * a[j]) j++;
      count += j - mid;
    }
    let i = lo;
    let k = lo;
    j = mid;
    while (i < mid || j < hi) {
      if (j >= hi || (i < mid && a[i] <= a[j])) buf[k++] = a[i++];
      else buf[k++] = a[j++];
    }
    for (let t = lo; t < hi; t++) a[t] = buf[t];
    return count;
  };
  return sortCount(0, a.length);
};

module.exports = { reversePairs };
