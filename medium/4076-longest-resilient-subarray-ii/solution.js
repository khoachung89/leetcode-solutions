/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function resilientSubarray(nums, k) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const n = nums.length;
  let best = 1;
  let i = 0;
  while (i < n) {
    const r = nums[i] % k;
    let j = i;
    while (j < n && nums[j] % k === r) j++;
    const m = j - i; // run of equal residues
    const step = k / gcd(r, k); // (L - 1) must be a multiple of step
    best = Math.max(best, 1 + Math.floor((m - 1) / step) * step);
    i = j;
  }
  return best;
}

module.exports = { resilientSubarray };
