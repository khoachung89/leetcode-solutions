/**
 * @param {number[]} power
 * @return {number}
 */
var maximumTotalDamage = function (power) {
  const cnt = new Map();
  for (const p of power) cnt.set(p, (cnt.get(p) || 0) + 1);
  const vals = [...cnt.keys()].sort((a, b) => a - b);
  const dp = new Array(vals.length + 1).fill(0); // dp[i] = best using the first i distinct values
  let j = 0; // vals[0..j) are all < vals[i] - 2
  for (let i = 0; i < vals.length; i++) {
    const v = vals[i];
    while (vals[j] < v - 2) j++;
    dp[i + 1] = Math.max(dp[i], dp[j] + v * cnt.get(v));
  }
  return dp[vals.length];
};

module.exports = { maximumTotalDamage };
