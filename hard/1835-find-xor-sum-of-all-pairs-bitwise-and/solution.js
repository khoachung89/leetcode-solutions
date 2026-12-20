/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
var getXORSum = function (arr1, arr2) {
  let x1 = 0;
  for (const a of arr1) x1 ^= a;
  let x2 = 0;
  for (const b of arr2) x2 ^= b;
  // AND distributes over XOR: XOR of all (a & b) = (XOR arr1) & (XOR arr2)
  return x1 & x2;
};

module.exports = { getXORSum };
