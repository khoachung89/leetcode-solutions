/**
 * @param {number} n
 * @return {number}
 */
var countPrimes = function (n) {
  if (n < 3) return 0;
  const composite = new Uint8Array(n); // composite[i] = 1 once i is crossed out
  let count = 0;
  for (let i = 2; i < n; i++) {
    if (composite[i]) continue;
    count++;
    // Smaller multiples of i were already crossed out by smaller primes.
    for (let j = i * i; j < n; j += i) composite[j] = 1;
  }
  return count;
};

module.exports = { countPrimes };
