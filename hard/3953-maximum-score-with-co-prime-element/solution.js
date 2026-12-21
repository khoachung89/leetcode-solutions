/**
 * @param {number[]} nums
 * @param {number} maxVal
 * @return {number}
 */
var maxScore = function (nums, maxVal) {
  const n = nums.length;
  let M = maxVal;
  for (const x of nums) M = Math.max(M, x);
  const freq = new Int32Array(M + 1);
  for (const x of nums) freq[x]++;
  const cnt = new Int32Array(M + 1); // elements divisible by d
  for (let d = 1; d <= M; d++) for (let v = d; v <= M; v += d) cnt[d] += freq[v];
  // Moebius function by a linear sieve
  const mu = new Int8Array(M + 1);
  mu[1] = 1;
  const comp = new Uint8Array(M + 1);
  const primes = [];
  for (let i = 2; i <= M; i++) {
    if (!comp[i]) { primes.push(i); mu[i] = -1; }
    for (const p of primes) {
      if (i * p > M) break;
      comp[i * p] = 1;
      if (i % p === 0) { mu[i * p] = 0; break; }
      mu[i * p] = -mu[i];
    }
  }
  const coprime = new Int32Array(M + 1); // elements coprime with v
  for (let d = 1; d <= M; d++) {
    if (mu[d] === 0 || cnt[d] === 0) continue;
    const add = mu[d] * cnt[d];
    for (let v = d; v <= M; v += d) coprime[v] += add;
  }
  let best = -Infinity;
  for (const x of nums) {
    const bad = n - coprime[x] - (x > 1 ? 1 : 0); // keep x and pick it
    best = Math.max(best, x - bad);
  }
  for (let v = 1; v <= maxVal; v++) {
    const bad = n - coprime[v]; // change one element to v and pick it
    best = Math.max(best, v - Math.max(bad, 1));
  }
  return best;
};

module.exports = { maxScore };
