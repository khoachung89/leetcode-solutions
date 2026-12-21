/**
 * @param {string} s
 * @return {number}
 */
var sumOfLargestPrimes = function (s) {
  const isPrime = (x) => {
    if (x < 2) return false;
    if (x % 2 === 0) return x === 2;
    for (let i = 3; i * i <= x; i += 2) if (x % i === 0) return false;
    return true;
  };
  const primes = new Set();
  for (let i = 0; i < s.length; i++) {
    let value = 0; // at most 10 digits, exact in a double
    for (let j = i; j < s.length; j++) {
      value = value * 10 + (s.charCodeAt(j) - 48); // leading zeros vanish on their own
      if (!primes.has(value) && isPrime(value)) primes.add(value);
    }
  }
  return [...primes].sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b, 0);
};

module.exports = { sumOfLargestPrimes };
