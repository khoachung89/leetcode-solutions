/**
 * @param {string} s
 * @return {number}
 */
var minimumBeautifulSubstrings = function (s) {
  const powers = new Set();
  for (let p = 1; p < 1 << 15; p *= 5) powers.add(p);
  const n = s.length;
  const INF = n + 1;
  const dp = new Array(n + 1).fill(INF); // dp[i] = fewest pieces for s[0..i)
  dp[0] = 0;
  for (let j = 0; j < n; j++) {
    if (dp[j] === INF || s[j] === "0") continue; // unreachable, or leading zero
    let value = 0;
    for (let i = j; i < n; i++) {
      value = value * 2 + (s[i] === "1" ? 1 : 0);
      if (powers.has(value)) dp[i + 1] = Math.min(dp[i + 1], dp[j] + 1);
    }
  }
  return dp[n] === INF ? -1 : dp[n];
};

module.exports = { minimumBeautifulSubstrings };
