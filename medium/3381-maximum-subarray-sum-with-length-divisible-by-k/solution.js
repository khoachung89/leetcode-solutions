/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubarraySum = function (nums, k) {
  const minPre = new Array(k).fill(Infinity); // smallest prefix sum at each index mod k
  minPre[0] = 0;
  let pre = 0;
  let best = -Infinity;
  for (let i = 1; i <= nums.length; i++) {
    pre += nums[i - 1];
    const r = i % k;
    if (minPre[r] !== Infinity) best = Math.max(best, pre - minPre[r]);
    minPre[r] = Math.min(minPre[r], pre);
  }
  return best;
};

module.exports = { maxSubarraySum };
