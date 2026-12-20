/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  // For every bit, count how often it is set, modulo 3, with two bit masks:
  // a bit in `ones` means count % 3 == 1, a bit in `twos` means count % 3 == 2.
  let ones = 0;
  let twos = 0;
  for (const x of nums) {
    ones = (ones ^ x) & ~twos;
    twos = (twos ^ x) & ~ones;
  }
  return ones;
};

module.exports = { singleNumber };
