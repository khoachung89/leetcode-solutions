/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSum = function (nums, k) {
  const n = nums.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums[a] - nums[b] || a - b);
  const rank = new Int32Array(n);
  order.forEach((idx, rk) => { rank[idx] = rk; });
  const G = new Array(n + 1).fill(0); // prefix sums of values by rank
  for (let i = 0; i < n; i++) G[i + 1] = G[i] + nums[order[i]];
  let LOG = 1;
  while (LOG * 2 <= n) LOG *= 2;

  const bc = new Int32Array(n + 1);   // Fenwick tree over ranks: count inside the window
  const bs = new Float64Array(n + 1); // Fenwick tree over ranks: sum inside the window
  const prefixCount = (p) => { // inside ranks < p
    let c = 0;
    for (; p > 0; p -= p & -p) c += bc[p];
    return c;
  };
  const smallestInside = (t) => { // sum of the t smallest inside values
    let pos = 0, c = 0, s = 0;
    for (let step = LOG; step > 0; step >>= 1) {
      const nxt = pos + step;
      if (nxt <= n && c + bc[nxt] <= t) { pos = nxt; c += bc[nxt]; s += bs[nxt]; }
    }
    return s;
  };
  const smallestOutside = (q) => { // sum of the q smallest outside values
    let pos = 0, c = 0, s = 0;
    for (let step = LOG; step > 0; step >>= 1) {
      const nxt = pos + step;
      if (nxt <= n && c + (step - bc[nxt]) <= q) {
        pos = nxt; c += step - bc[nxt]; s += G[nxt] - G[nxt - step] - bs[nxt];
      }
    }
    return s;
  };

  let best = -Infinity;
  for (let i = 0; i < n; i++) {
    bc.fill(0); bs.fill(0);
    let total = 0;
    for (let j = i; j < n; j++) {
      for (let p = rank[j] + 1; p <= n; p += p & -p) { bc[p]++; bs[p] += nums[j]; }
      total += nums[j];
      const L = j - i + 1;
      let gain = 0;
      if (k > 0 && L < n) {
        const p0 = n - L;
        const a0 = prefixCount(p0);                   // inside ranks < p0
        const b1 = (n - p0 - 1) - (L - prefixCount(p0 + 1)); // outside ranks >= p0 + 1
        const t = Math.min(k, Math.max(a0, b1));      // swaps that do not lose value
        if (t > 0) {
          const largestOut = (G[n] - total) - smallestOutside(n - L - t);
          gain = largestOut - smallestInside(t);
        }
      }
      best = Math.max(best, total + gain);
    }
  }
  return best;
};

module.exports = { maxSum };
