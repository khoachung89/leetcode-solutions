/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  let result = 0;
  for (const x of nums) result ^= x; // pairs cancel out: a ^ a = 0
  return result;
};

module.exports = { singleNumber };
