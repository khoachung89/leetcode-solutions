/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minimumTotalCost = function (nums1, nums2) {
  const n = nums1.length;
  const freq = new Map();
  let bad = 0;
  let cost = 0;
  for (let i = 0; i < n; i++) {
    if (nums1[i] === nums2[i]) {
      bad++;
      cost += i;
      freq.set(nums1[i], (freq.get(nums1[i]) || 0) + 1);
    }
  }
  // a value filling more than half of the bad slots needs outside helpers
  let dom = 0, f = 0;
  for (const [v, c] of freq) {
    if (c > f) {
      dom = v;
      f = c;
    }
  }
  let need = 2 * f - bad;
  for (let i = 0; need > 0 && i < n; i++) {
    if (nums1[i] !== nums2[i] && nums1[i] !== dom && nums2[i] !== dom) {
      cost += i;
      need--;
    }
  }
  return need <= 0 ? cost : -1;
};

module.exports = { minimumTotalCost };
