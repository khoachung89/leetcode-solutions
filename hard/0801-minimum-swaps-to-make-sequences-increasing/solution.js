/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSwap = function (nums1, nums2) {
  // keep / swap: fewest swaps so far when position i-1 is left alone / swapped
  let keep = 0, swap = 1;
  for (let i = 1; i < nums1.length; i++) {
    let nkeep = Infinity, nswap = Infinity;
    if (nums1[i - 1] < nums1[i] && nums2[i - 1] < nums2[i]) {
      // same choice at i as at i-1 keeps both arrays increasing
      nkeep = Math.min(nkeep, keep);
      nswap = Math.min(nswap, swap + 1);
    }
    if (nums1[i - 1] < nums2[i] && nums2[i - 1] < nums1[i]) {
      // opposite choice at i and i-1 also works
      nkeep = Math.min(nkeep, swap);
      nswap = Math.min(nswap, keep + 1);
    }
    keep = nkeep;
    swap = nswap;
  }
  return Math.min(keep, swap);
};

module.exports = { minSwap };
