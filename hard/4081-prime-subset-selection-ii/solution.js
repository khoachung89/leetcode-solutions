/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
function maxPrimeSubset(n, s) {
  const primes = [];
  for (let p = 2; p <= n; p++) {
    let ok = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { ok = false; break; }
    if (ok) primes.push(p);
  }
  const m = primes.length;
  const INF = Infinity;
  // f[i][t] = fewest primes from primes[i..] with sum exactly t
  const f = Array.from({ length: m + 1 }, () => new Array(s + 1).fill(INF));
  f[m][0] = 0;
  for (let i = m - 1; i >= 0; i--) {
    const p = primes[i];
    for (let t = 0; t <= s; t++) {
      let best = f[i + 1][t];
      if (t >= p && f[i + 1][t - p] + 1 < best) best = f[i + 1][t - p] + 1;
      f[i][t] = best;
    }
  }
  let bestSum = 0;
  for (let t = s; t > 0; t--) {
    if (f[0][t] < INF) { bestSum = t; break; }
  }
  if (bestSum === 0) return [];
  // rebuild: take the smallest next prime that still allows an optimal finish
  const result = [];
  let need = f[0][bestSum];
  let rem = bestSum;
  let i = 0;
  while (need > 0) {
    while (!(primes[i] <= rem && f[i + 1][rem - primes[i]] === need - 1)) i++;
    result.push(primes[i]);
    rem -= primes[i];
    need--;
    i++;
  }
  return result;
}

module.exports = { maxPrimeSubset };
