/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxDotProduct = function (nums1, nums2) {
  const m = nums2.length;
  // prev[j] = best product using nums1[0..i) and nums2[0..j) with at least one pair (or -Infinity).
  let prev = new Array(m + 1).fill(-Infinity);
  for (const a of nums1) {
    const cur = new Array(m + 1).fill(-Infinity);
    for (let j = 1; j <= m; j++) {
      const pair = a * nums2[j - 1];
      cur[j] = Math.max(
        pair + Math.max(prev[j - 1], 0), // pair a with nums2[j-1], extend or start fresh
        prev[j], // skip a
        cur[j - 1] // skip nums2[j-1]
      );
    }
    prev = cur;
  }
  return prev[m];
};

module.exports = { maxDotProduct };
