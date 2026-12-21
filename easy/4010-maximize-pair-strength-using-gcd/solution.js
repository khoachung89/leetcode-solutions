/**
 * @param {number[]} nums
 * @return {number}
 */
var maxPairStrength = function (nums) {
  // a * b / gcd(a, b)^2 = (a / g) * (b / g): the product of the two coprime cofactors.
  const gcd = (x, y) => {
    while (y) [x, y] = [y, x % y];
    return x;
  };
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const g = gcd(nums[i], nums[j]);
      best = Math.max(best, (nums[i] / g) * (nums[j] / g));
    }
  }
  return best;
};

module.exports = { maxPairStrength };
