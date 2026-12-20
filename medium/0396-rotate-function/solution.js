/**
 * @param {number[]} nums
 * @return {number}
 */
var maxRotateFunction = function (nums) {
  const n = nums.length;
  let total = 0, f = 0;
  for (let i = 0; i < n; i++) {
    total += nums[i];
    f += i * nums[i];
  }
  let best = f;
  // Rotating once adds total to F and moves the last element
  // from weight n-1 to weight 0: F(k) = F(k-1) + total - n * nums[n-k].
  for (let k = 1; k < n; k++) {
    f += total - n * nums[n - k];
    best = Math.max(best, f);
  }
  return best;
};

module.exports = { maxRotateFunction };
