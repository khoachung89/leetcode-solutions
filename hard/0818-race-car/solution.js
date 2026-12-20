/**
 * @param {number} target
 * @return {number}
 */
var racecar = function (target) {
  // dp[t] = fewest instructions to reach position t from 0 with speed +1.
  const dp = new Array(target + 1).fill(0);
  for (let t = 1; t <= target; t++) {
    const n = 32 - Math.clz32(t); // n A's reach 2^n - 1, the first stop at or past t
    if ((1 << n) - 1 === t) {
      dp[t] = n;
      continue;
    }
    // Overshoot to 2^n - 1, reverse, then cover the gap backwards.
    let best = n + 1 + dp[(1 << n) - 1 - t];
    // Stop short at 2^(n-1) - 1, reverse, back up m A's, reverse again.
    for (let m = 0; m < n - 1; m++) {
      const rest = t - (1 << (n - 1)) + (1 << m);
      best = Math.min(best, n - 1 + 1 + m + 1 + dp[rest]);
    }
    dp[t] = best;
  }
  return dp[target];
};

module.exports = { racecar };
