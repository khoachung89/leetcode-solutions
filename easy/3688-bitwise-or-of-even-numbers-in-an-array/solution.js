/**
 * @param {number[]} nums
 * @return {number}
 */
var evenNumberBitwiseORs = function (nums) {
  let result = 0;
  for (const x of nums) {
    if (x % 2 === 0) result |= x;
  }
  return result;
};

module.exports = { evenNumberBitwiseORs };
