/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  const n = nums.length;
  // deques of indices as arrays with head pointers; values decreasing / increasing
  const maxq = new Array(n), minq = new Array(n);
  let mh = 0, mt = 0, nh = 0, nt = 0;
  let left = 0, total = 0;
  for (let right = 0; right < n; right++) {
    const x = nums[right];
    while (mt > mh && nums[maxq[mt - 1]] <= x) mt--;
    maxq[mt++] = right;
    while (nt > nh && nums[minq[nt - 1]] >= x) nt--;
    minq[nt++] = right;
    // cost only grows when the window widens, so shrink until it fits
    // (the product stays below 2^53, so doubles are exact)
    while ((nums[maxq[mh]] - nums[minq[nh]]) * (right - left + 1) > k) {
      left++;
      if (maxq[mh] < left) mh++;
      if (minq[nh] < left) nh++;
    }
    total += right - left + 1;
  }
  return total;
};

module.exports = { countSubarrays };
