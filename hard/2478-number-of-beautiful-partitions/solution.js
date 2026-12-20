/**
 * @param {string} s
 * @param {number} k
 * @param {number} minLength
 * @return {number}
 */
var beautifulPartitions = function (s, k, minLength) {
  const MOD = 1_000_000_007;
  const n = s.length;
  const isPrime = (c) => c === "2" || c === "3" || c === "5" || c === "7";
  if (!isPrime(s[0]) || isPrime(s[n - 1])) return 0;
  // a cut before index i: the left part ends on a non-prime, the right starts on a prime
  const canCut = (i) => !isPrime(s[i - 1]) && isPrime(s[i]);

  // prev[p]: ways to split s[0..p) into j - 1 parts, p being a legal boundary
  let prev = new Array(n + 1).fill(0);
  prev[0] = 1;
  for (let j = 0; j < k; j++) {
    const cur = new Array(n + 1).fill(0);
    let acc = 0; // sum of prev[p] over boundaries p <= i - minLength
    for (let i = minLength; i <= n; i++) {
      acc = (acc + prev[i - minLength]) % MOD;
      if (i === n || canCut(i)) cur[i] = acc;
    }
    prev = cur;
  }
  return prev[n];
};

module.exports = { beautifulPartitions };
