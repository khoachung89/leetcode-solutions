/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestSubarray = function (nums, k) {
  const limit = Math.max(...nums);
  const spf = new Int32Array(limit + 1).map((_, i) => i); // smallest prime factor sieve
  for (let i = 2; i * i <= limit; i++) {
    if (spf[i] !== i) continue;
    for (let j = i * i; j <= limit; j += i) if (spf[j] === j) spf[j] = i;
  }
  const primes = (x) => {
    const out = [];
    while (x > 1) {
      const p = spf[x];
      out.push(p);
      while (x % p === 0) x /= p;
    }
    return out;
  };
  const factors = nums.map(primes);
  const count = new Map(); // prime -> how many window elements have it
  let best = 0, left = 0;
  for (let right = 0; right < nums.length; right++) {
    for (const p of factors[right]) count.set(p, (count.get(p) || 0) + 1);
    while (count.size > k) {
      for (const p of factors[left]) {
        const c = count.get(p) - 1;
        if (c === 0) count.delete(p);
        else count.set(p, c);
      }
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};

module.exports = { longestSubarray };
