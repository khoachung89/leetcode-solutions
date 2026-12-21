/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumStrongPairXor = function (nums) {
  let best = 0;
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      const x = nums[i], y = nums[j];
      // Strong pair: the gap is at most the smaller value.
      if (Math.abs(x - y) <= Math.min(x, y)) best = Math.max(best, x ^ y);
    }
  }
  return best;
};

module.exports = { maximumStrongPairXor };
