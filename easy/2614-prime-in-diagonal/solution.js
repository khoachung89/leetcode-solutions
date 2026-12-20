/**
 * @param {number[][]} nums
 * @return {number}
 */
var diagonalPrime = function (nums) {
  const isPrime = (x) => {
    if (x < 2) return false;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return true;
  };
  const n = nums.length;
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (const x of [nums[i][i], nums[i][n - 1 - i]]) {
      if (x > best && isPrime(x)) best = x;
    }
  }
  return best;
};

module.exports = { diagonalPrime };
