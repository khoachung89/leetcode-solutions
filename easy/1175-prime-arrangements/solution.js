/**
 * @param {number} n
 * @return {number}
 */
var numPrimeArrangements = function (n) {
  const MOD = 1000000007n;
  // Sieve of Eratosthenes to count the primes in 1..n.
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = false;
  if (n >= 1) isPrime[1] = false;
  for (let i = 2; i * i <= n; i++) {
    if (!isPrime[i]) continue;
    for (let j = i * i; j <= n; j += i) isPrime[j] = false;
  }
  let primes = 0;
  for (let i = 0; i <= n; i++) if (isPrime[i]) primes++;

  // Primes permute among the prime positions, the rest among the others.
  // BigInt keeps the products exact before taking the modulus.
  let ans = 1n;
  for (let k = 2; k <= primes; k++) ans = (ans * BigInt(k)) % MOD;
  for (let k = 2; k <= n - primes; k++) ans = (ans * BigInt(k)) % MOD;
  return Number(ans);
};

module.exports = { numPrimeArrangements };
