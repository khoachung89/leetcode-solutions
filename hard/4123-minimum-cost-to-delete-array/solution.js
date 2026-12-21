/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function (nums) {
  const n = nums.length;
  const total = nums[0] + nums[n - 1]; // the two ends always pay
  let negSum = 0;
  let negCount = 0;
  let maxNeg = null; // negative value closest to zero
  let minNonNeg = null; // smallest value >= 0
  for (let i = 1; i < n - 1; i++) {
    const x = nums[i];
    if (x < 0) {
      negSum += x;
      negCount++;
      if (maxNeg === null || x > maxNeg) maxNeg = x;
    } else if (minNonNeg === null || x < minNonNeg) {
      minNonNeg = x;
    }
  }
  // Interior endpoints must come in pairs: take every negative, then fix the parity.
  let extra = negSum;
  if (negCount % 2 === 1) {
    extra = negSum - maxNeg;
    if (minNonNeg !== null) extra = Math.min(extra, negSum + minNonNeg);
  }
  return total + extra;
};

module.exports = { minCost };
