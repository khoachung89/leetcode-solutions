/**
 * Divide and conquer: for each split, add the subarrays that cross the middle.
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function (nums) {
  const n = nums.length;
  let total = n; // every single-element subarray has ratio 1
  const stack = [[0, n - 1]];
  while (stack.length > 0) {
    const [lo, hi] = stack.pop();
    if (lo >= hi) continue;
    const mid = (lo + hi) >> 1;
    stack.push([lo, mid], [mid + 1, hi]);
    const m = hi - mid;
    const RM = new Array(m), Rm = new Array(m); // prefix max / min of the right half
    const PB = new Float64Array(m + 1); // prefix sums of RM / Rm
    const PM = new Float64Array(m + 1); // prefix sums of RM
    const PI = new Float64Array(m + 1); // prefix sums of 1 / Rm
    let mx = 0, mn = Infinity;
    for (let t = 0; t < m; t++) {
      const x = nums[mid + 1 + t];
      if (x > mx) mx = x;
      if (x < mn) mn = x;
      RM[t] = mx; Rm[t] = mn;
      PB[t + 1] = PB[t] + mx / mn;
      PM[t + 1] = PM[t] + mx;
      PI[t + 1] = PI[t] + 1 / mn;
    }
    let LM = 0, Lm = Infinity, p1 = 0, p2 = 0;
    for (let l = mid; l >= lo; l--) {
      const x = nums[l];
      if (x > LM) LM = x;
      if (x < Lm) Lm = x;
      while (p1 < m && RM[p1] <= LM) p1++; // first right index whose max exceeds LM
      while (p2 < m && Rm[p2] >= Lm) p2++; // first right index whose min is below Lm
      const a = Math.min(p1, p2), b = Math.max(p1, p2);
      total += (a * LM) / Lm; // max and min both from the left half
      total += PB[m] - PB[b]; // max and min both from the right half
      if (p1 < p2) total += (PM[b] - PM[a]) / Lm; // max right, min left
      else total += LM * (PI[b] - PI[a]); // max left, min right
    }
  }
  return total;
};

module.exports = { extremumRatioSum };
