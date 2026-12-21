/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
  const need = new Array(n).fill(0); // need[v]: bitmask of nodes that must come before v
  for (const [u, v] of edges) need[v] |= 1 << u;
  const full = (1 << n) - 1;
  // dp[mask]: best profit when the nodes in mask fill positions 1..popcount(mask)
  const dp = new Int32Array(1 << n).fill(-1);
  const bits = new Uint8Array(1 << n);
  for (let mask = 1; mask <= full; mask++) bits[mask] = bits[mask >> 1] + (mask & 1);
  dp[0] = 0;
  for (let mask = 0; mask < full; mask++) {
    const cur = dp[mask];
    if (cur < 0) continue;
    const position = bits[mask] + 1;
    for (let v = 0; v < n; v++) {
      const bit = 1 << v;
      if ((mask & bit) === 0 && (need[v] & mask) === need[v]) {
        const cand = cur + score[v] * position;
        if (cand > dp[mask | bit]) dp[mask | bit] = cand;
      }
    }
  }
  return dp[full];
};

module.exports = { maxProfit };
