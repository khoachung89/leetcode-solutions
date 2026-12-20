/**
 * @param {number[]} nums
 * @return {number}
 */
var subsetXORSum = function (nums) {
  // A bit set in any number is set in exactly half of the 2^n subset XORs.
  let bits = 0;
  for (const x of nums) bits |= x;
  return bits * 2 ** (nums.length - 1);
};

module.exports = { subsetXORSum };
