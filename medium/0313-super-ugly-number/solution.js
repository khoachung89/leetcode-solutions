/**
 * @param {number} n
 * @param {number[]} primes
 * @return {number}
 */
var nthSuperUglyNumber = function (n, primes) {
  const ugly = new Array(n).fill(1);
  const idx = new Array(primes.length).fill(0); // idx[j]: next ugly number to multiply by primes[j]
  const next = primes.slice(); // next[j] = ugly[idx[j]] * primes[j], the candidate from prime j
  for (let i = 1; i < n; i++) {
    let smallest = Infinity;
    for (const v of next) if (v < smallest) smallest = v;
    ugly[i] = smallest;
    for (let j = 0; j < primes.length; j++) {
      if (next[j] === smallest) {
        // advance every prime that produced it (no duplicates)
        idx[j]++;
        next[j] = ugly[idx[j]] * primes[j];
      }
    }
  }
  return ugly[n - 1];
};

module.exports = { nthSuperUglyNumber };
