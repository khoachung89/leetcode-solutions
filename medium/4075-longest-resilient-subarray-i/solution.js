/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var resilientSubarray = function (nums, k) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const n = nums.length;
  let best = 1;
  let i = 0;
  while (i < n) {
    const r = nums[i] % k;
    let j = i;
    while (j < n && nums[j] % k === r) j++;
    const run = j - i;
    const step = k / gcd(r, k); // length - 1 must be a multiple of step
    best = Math.max(best, 1 + Math.floor((run - 1) / step) * step);
    i = j;
  }
  return best;
};

module.exports = { resilientSubarray };
