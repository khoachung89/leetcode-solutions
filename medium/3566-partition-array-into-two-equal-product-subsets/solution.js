/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */
var checkEqualPartitions = function (nums, target) {
  const n = nums.length;
  const full = (1 << n) - 1;
  // Products stay at most target (<= 1e15 < 2^53) before the comparison, so they are exact.
  const productIsTarget = (mask) => {
    let p = 1;
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) {
        p *= nums[i];
        if (p > target) return false; // stop early, the product only grows
      }
    }
    return p === target;
  };
  for (let mask = 1; mask < full; mask++) {
    if (productIsTarget(mask) && productIsTarget(full ^ mask)) return true;
  }
  return false;
};

module.exports = { checkEqualPartitions };
