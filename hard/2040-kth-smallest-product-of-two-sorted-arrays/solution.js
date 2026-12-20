/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
function kthSmallestProduct(nums1, nums2, k) {
  const m = nums2.length;

  // number of pairs (a, b) with a * b <= x
  const countAtMost = (x) => {
    let total = 0;
    for (const a of nums1) {
      let lo = 0;
      let hi = m;
      if (a >= 0) {
        // a * b does not decrease along nums2: count the prefix with a * b <= x
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (a * nums2[mid] <= x) lo = mid + 1;
          else hi = mid;
        }
        total += lo;
      } else {
        // a * b does not increase along nums2: count the suffix with a * b <= x
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (a * nums2[mid] <= x) hi = mid;
          else lo = mid + 1;
        }
        total += m - lo;
      }
    }
    return total;
  };

  let lo = -1e10;
  let hi = 1e10;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (countAtMost(mid) >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

module.exports = { kthSmallestProduct };
