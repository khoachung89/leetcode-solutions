/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
function maxPrimes(n, s) {
  // to pick as many primes as possible, pick the smallest ones first
  if (n < 2) return [];
  const composite = new Uint8Array(n + 1);
  for (let i = 2; i * i <= n; i++) {
    if (!composite[i]) for (let j = i * i; j <= n; j += i) composite[j] = 1;
  }
  const result = [];
  let total = 0;
  for (let p = 2; p <= n; p++) {
    if (composite[p]) continue;
    if (total + p > s) break;
    total += p;
    result.push(p);
  }
  return result;
}

module.exports = { maxPrimes };
