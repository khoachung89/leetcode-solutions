/**
 * @param {number} n
 * @return {number}
 */
var largestPrime = function (n) {
  if (n < 2) return 0;
  const isPrime = new Uint8Array(n + 1).fill(1);
  isPrime[0] = isPrime[1] = 0;
  for (let p = 2; p * p <= n; p++) {
    if (!isPrime[p]) continue;
    for (let q = p * p; q <= n; q += p) isPrime[q] = 0;
  }
  let best = 0;
  let total = 0;
  for (let q = 2; q <= n; q++) {
    if (!isPrime[q]) continue;
    total += q; // 2 + 3 + ... + q
    if (total > n) break;
    if (isPrime[total]) best = total;
  }
  return best;
};

module.exports = { largestPrime };
