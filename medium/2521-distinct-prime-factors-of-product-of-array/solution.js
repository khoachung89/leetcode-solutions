/**
 * @param {number[]} nums
 * @return {number}
 */
var distinctPrimeFactors = function (nums) {
  const primes = new Set();
  for (let x of nums) {
    for (let p = 2; p * p <= x; p++) {
      if (x % p === 0) {
        primes.add(p);
        while (x % p === 0) x /= p;
      }
    }
    if (x > 1) primes.add(x); // what is left is a prime itself
  }
  return primes.size;
};

module.exports = { distinctPrimeFactors };
