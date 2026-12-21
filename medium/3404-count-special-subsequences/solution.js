const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b];
  return a;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfSubsequences = function (nums) {
  const n = nums.length;
  const ratios = new Map(); // reduced nums[p] / nums[q] encoded as a * 1001 + b -> count
  let total = 0;
  for (let r = 4; r < n - 2; r++) {
    const q = r - 2; // the newest q that becomes legal for this r
    for (let p = 0; p < q - 1; p++) {
      const g = gcd(nums[p], nums[q]);
      const key = (nums[p] / g) * 1001 + nums[q] / g;
      ratios.set(key, (ratios.get(key) || 0) + 1);
    }
    for (let s = r + 2; s < n; s++) {
      const g = gcd(nums[s], nums[r]);
      total += ratios.get((nums[s] / g) * 1001 + nums[r] / g) || 0;
    }
  }
  return total;
};

module.exports = { numberOfSubsequences };
