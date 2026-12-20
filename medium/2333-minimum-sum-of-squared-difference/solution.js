/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k1
 * @param {number} k2
 * @return {number}
 */
var minSumSquareDiff = function (nums1, nums2, k1, k2) {
  const diffs = nums1.map((a, i) => Math.abs(a - nums2[i]));
  const k = k1 + k2; // a step on either array shrinks one gap by 1
  let sum = 0, maxD = 0;
  for (const d of diffs) {
    sum += d;
    maxD = Math.max(maxD, d);
  }
  if (sum <= k) return 0;
  const cost = (x) => {
    let s = 0;
    for (const d of diffs) if (d > x) s += d - x;
    return s;
  };
  let lo = 0, hi = maxD; // smallest cap x with cost(x) <= k
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (cost(mid) <= k) hi = mid;
    else lo = mid + 1;
  }
  const x = lo;
  const rem = k - cost(x); // leftover steps: lower `rem` gaps from x to x - 1
  let total = 0;
  for (const d of diffs) {
    const v = Math.min(d, x);
    total += v * v;
  }
  return total - rem * (2 * x - 1);
};

module.exports = { minSumSquareDiff };
