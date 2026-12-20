/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var countPrimeSetBits = function (left, right) {
  // Bit p is set when p is prime: 2, 3, 5, 7, 11, 13, 17, 19.
  const PRIMES = 665772;
  let count = 0;
  for (let x = left; x <= right; x++) {
    let bits = 0;
    for (let v = x; v > 0; v &= v - 1) bits++; // clear the lowest set bit
    count += (PRIMES >> bits) & 1;
  }
  return count;
};

module.exports = { countPrimeSetBits };
