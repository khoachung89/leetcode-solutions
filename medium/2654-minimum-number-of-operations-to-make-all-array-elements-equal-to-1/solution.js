/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const n = nums.length;
  let ones = 0;
  for (const x of nums) if (x === 1) ones++;
  if (ones > 0) return n - ones;
  let best = n + 1; // shortest window whose gcd is 1
  for (let i = 0; i < n; i++) {
    let g = nums[i];
    for (let j = i + 1; j < n; j++) {
      g = gcd(g, nums[j]);
      if (g === 1) {
        best = Math.min(best, j - i + 1);
        break;
      }
    }
  }
  if (best > n) return -1;
  return best - 1 + (n - 1);
};

module.exports = { minOperations };
