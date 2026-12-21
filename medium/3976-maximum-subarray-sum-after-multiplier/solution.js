/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubarraySum = function (nums, k) {
  // Kadane with three phases: before / inside / after the transformed segment.
  const bestWith = (f) => {
    let before = -Infinity, inside = -Infinity, after = -Infinity, best = -Infinity;
    for (const x of nums) {
      const newInside = Math.max(inside, before, 0) + f(x); // continue, or start the segment here
      const newAfter = Math.max(after, inside) + x;
      before = Math.max(before, 0) + x;
      inside = newInside;
      after = newAfter;
      best = Math.max(best, inside, after);
    }
    return best;
  };
  // Math.trunc is floor for positives and ceiling for negatives
  return Math.max(bestWith((x) => x * k), bestWith((x) => Math.trunc(x / k)));
};

module.exports = { maxSubarraySum };
