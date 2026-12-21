/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var maxSum = function (nums, m, k) {
  const count = new Map(); // value -> occurrences inside the window
  let window = 0;
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    count.set(x, (count.get(x) || 0) + 1);
    window += x;
    if (i >= k) {
      const y = nums[i - k];
      const c = count.get(y) - 1;
      if (c === 0) count.delete(y);
      else count.set(y, c);
      window -= y;
    }
    if (i >= k - 1 && count.size >= m) best = Math.max(best, window);
  }
  return best;
};

module.exports = { maxSum };
