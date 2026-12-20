/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function (nums) {
  let xorAll = 0;
  for (const x of nums) xorAll ^= x; // pairs cancel, leaving a ^ b
  const lowBit = xorAll & -xorAll; // a bit where a and b differ
  let a = 0;
  for (const x of nums) {
    if ((x & lowBit) !== 0) a ^= x; // only the group with that bit set
  }
  return [a, xorAll ^ a];
};

module.exports = { singleNumber };
