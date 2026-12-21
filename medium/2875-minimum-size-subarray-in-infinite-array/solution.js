/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var minSizeSubarray = function (nums, target) {
  const n = nums.length;
  let total = 0;
  for (const x of nums) total += x;
  const full = Math.floor(target / total); // whole copies
  const rem = target % total; // the rest
  if (rem === 0) return full * n;
  // shortest window with sum rem in nums + nums (positive values -> sliding window)
  let best = Infinity;
  let left = 0;
  let s = 0;
  for (let right = 0; right < 2 * n; right++) {
    s += nums[right % n];
    while (s > rem) {
      s -= nums[left % n];
      left++;
    }
    if (s === rem) best = Math.min(best, right - left + 1);
  }
  return best === Infinity ? -1 : full * n + best;
};

module.exports = { minSizeSubarray };
