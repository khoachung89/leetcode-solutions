/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function (nums, k) {
  const count = new Map(); // value -> occurrences inside the window
  let window = 0, best = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    count.set(x, (count.get(x) || 0) + 1);
    window += x;
    if (i >= k) {
      // drop the element that just left the window
      const y = nums[i - k];
      window -= y;
      const c = count.get(y) - 1;
      if (c === 0) count.delete(y);
      else count.set(y, c);
    }
    if (i >= k - 1 && count.size === k) best = Math.max(best, window); // k distinct values
  }
  return best;
};

module.exports = { maximumSubarraySum };
