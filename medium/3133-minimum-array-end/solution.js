/**
 * @param {number} n
 * @param {number} x
 * @return {number}
 */
var minEnd = function (n, x) {
  // BigInt: the answer can pass 2^32, where JS bitwise operators stop working
  const bx = BigInt(x);
  let result = bx;
  let rest = BigInt(n - 1); // the last element is the (n-1)-th number above x that keeps x's bits
  let bit = 1n;
  while (rest > 0n) {
    if ((bx & bit) === 0n) {
      // free position: put the next bit of n - 1 here
      if (rest & 1n) result |= bit;
      rest >>= 1n;
    }
    bit <<= 1n;
  }
  return Number(result);
};

module.exports = { minEnd };
