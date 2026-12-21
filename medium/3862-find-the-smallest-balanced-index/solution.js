const CAP = 1e15; // above any possible left sum (at most 1e5 * 1e9 = 1e14), below 2^53

/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestBalancedIndex = function (nums) {
  const n = nums.length;
  // suffix[i] = product of nums[i..], clamped to CAP + 1 once it is too large to matter.
  const suffix = new Array(n + 1).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    suffix[i] = suffix[i + 1] > Math.floor(CAP / nums[i]) ? CAP + 1 : suffix[i + 1] * nums[i];
  }
  let left = 0;
  for (let i = 0; i < n; i++) {
    if (left === suffix[i + 1]) return i;
    left += nums[i];
  }
  return -1;
};

module.exports = { smallestBalancedIndex };
