/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let ops = 0;
  for (const x of nums) {
    // after `ops` suffix flips, x currently reads as x ^ (ops & 1)
    if ((x ^ (ops & 1)) === 0) ops++;
  }
  return ops;
};

module.exports = { minOperations };
