const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b];
  return a;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxLength = function (nums) {
  // values are at most 10, so lcm <= 2520 and gcd <= 10: once the product
  // passes 25200 no longer subarray from this start can match
  const LIMIT = 2520 * 10;
  let ans = 0;
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    let prod = 1, g = 0, l = 1;
    for (let j = i; j < n; j++) {
      prod *= nums[j];
      if (prod > LIMIT) break;
      g = gcd(g, nums[j]);
      l = (l * nums[j]) / gcd(l, nums[j]);
      if (prod === l * g) ans = Math.max(ans, j - i + 1);
    }
  }
  return ans;
};

module.exports = { maxLength };
