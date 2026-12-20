/**
 * @param {number} n
 * @param {number[][]} relations
 * @param {number} k
 * @return {number}
 */
var minNumberOfSemesters = function (n, relations, k) {
  const prereq = new Array(n).fill(0); // bitmask of courses that must come before course i
  for (const [a, b] of relations) prereq[b - 1] |= 1 << (a - 1);
  const size = 1 << n;
  const bits = new Uint8Array(size);
  for (let m = 1; m < size; m++) bits[m] = bits[m >> 1] + (m & 1);
  const INF = n + 1;
  const dp = new Array(size).fill(INF); // dp[mask] = fewest semesters to finish exactly `mask`
  dp[0] = 0;
  for (let mask = 0; mask < size; mask++) {
    if (dp[mask] === INF) continue;
    let avail = 0;
    for (let i = 0; i < n; i++) {
      if (!((mask >> i) & 1) && (prereq[i] & mask) === prereq[i]) avail |= 1 << i;
    }
    if (bits[avail] <= k) {
      const nxt = mask | avail;
      dp[nxt] = Math.min(dp[nxt], dp[mask] + 1);
      continue;
    }
    for (let sub = avail; sub > 0; sub = (sub - 1) & avail) {
      if (bits[sub] === k) {
        const nxt = mask | sub;
        dp[nxt] = Math.min(dp[nxt], dp[mask] + 1);
      }
    }
  }
  return dp[size - 1];
};

module.exports = { minNumberOfSemesters };
