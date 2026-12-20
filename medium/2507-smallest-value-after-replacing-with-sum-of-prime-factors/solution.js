/**
 * @param {number} n
 * @return {number}
 */
var smallestValue = function (n) {
  for (;;) {
    let total = 0, x = n;
    for (let p = 2; p * p <= x; p++) {
      while (x % p === 0) {
        total += p;
        x /= p;
      }
    }
    if (x > 1) total += x;
    if (total === n) return n; // n is prime, or n == 4
    n = total;
  }
};

module.exports = { smallestValue };
