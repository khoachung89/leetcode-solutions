/**
 * @param {number[]} nums
 * @return {boolean}
 */
var hasTrailingZeros = function (nums) {
  let even = 0;
  for (const x of nums) if (x % 2 === 0 && ++even >= 2) return true;
  return false;
};

module.exports = { hasTrailingZeros };
