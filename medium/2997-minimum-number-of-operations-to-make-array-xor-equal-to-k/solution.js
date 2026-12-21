/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  let x = k;
  for (const v of nums) x ^= v;
  let bits = 0;
  while (x) {
    x &= x - 1;
    bits++;
  }
  return bits;
};

module.exports = { minOperations };
