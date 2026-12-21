/**
 * @param {number} n
 * @param {number} start
 * @param {number[][]} requests
 * @return {number}
 */
var elevatorRequests = function (n, start, requests) {
  const k = requests.length, full = (1 << k) - 1;
  const arrive = requests.map((r) => r[0]), floor = requests.map((r) => r[1]);
  // dp[mask * k + i]: earliest time to have fulfilled the requests in mask, the last one being i
  // (so the elevator stands on floor[i]). Arriving earlier is never worse: it can wait.
  const dp = new Float64Array((full + 1) * k).fill(Infinity);
  for (let i = 0; i < k; i++) dp[(1 << i) * k + i] = Math.max(Math.abs(start - floor[i]), arrive[i]);
  for (let mask = 1; mask <= full; mask++) {
    for (let i = 0; i < k; i++) {
      const t = dp[mask * k + i];
      if (t === Infinity) continue;
      for (let j = 0; j < k; j++) {
        if ((mask >> j) & 1) continue;
        const nt = Math.max(t + Math.abs(floor[i] - floor[j]), arrive[j]);
        const idx = (mask | (1 << j)) * k + j;
        if (nt < dp[idx]) dp[idx] = nt;
      }
    }
  }
  let best = Infinity;
  for (let i = 0; i < k; i++) best = Math.min(best, dp[full * k + i]);
  return best;
};

module.exports = { elevatorRequests };
