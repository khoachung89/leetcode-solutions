/**
 * @param {number[]} nums
 * @return {boolean}
 */
var primeSubOperation = function (nums) {
  const limit = Math.max(...nums) + 1;
  const sieve = new Array(limit + 1).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i <= limit; i++) {
    if (sieve[i]) for (let j = i * i; j <= limit; j += i) sieve[j] = false;
  }
  const primes = [];
  for (let i = 2; i <= limit; i++) if (sieve[i]) primes.push(i);

  // index of the first prime >= target
  const lowerBound = (target) => {
    let lo = 0, hi = primes.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (primes[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  let prev = 0;
  for (let x of nums) {
    const idx = lowerBound(x - prev) - 1; // largest prime < x - prev
    if (idx >= 0) x -= primes[idx];
    if (x <= prev) return false;
    prev = x;
  }
  return true;
};

module.exports = { primeSubOperation };
