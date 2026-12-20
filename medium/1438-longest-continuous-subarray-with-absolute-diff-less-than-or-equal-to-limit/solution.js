/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
var longestSubarray = function (nums, limit) {
  // Deques as arrays with a moving head index (O(1) pops from the front).
  const maxq = []; // non-increasing values: maxq[maxHead] is the window max
  const minq = []; // non-decreasing values: minq[minHead] is the window min
  let maxHead = 0;
  let minHead = 0;
  let left = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right++) {
    const x = nums[right];
    while (maxq.length > maxHead && maxq[maxq.length - 1] < x) maxq.pop();
    maxq.push(x);
    while (minq.length > minHead && minq[minq.length - 1] > x) minq.pop();
    minq.push(x);
    // Shrink from the left until max - min fits the limit.
    while (maxq[maxHead] - minq[minHead] > limit) {
      if (nums[left] === maxq[maxHead]) maxHead++;
      if (nums[left] === minq[minHead]) minHead++;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { longestSubarray };
