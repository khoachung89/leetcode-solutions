/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
var numWays = function (words, target) {
  const MOD = 1000000007;
  const width = words[0].length, t = target.length;
  // count[k * 26 + c]: how many words have letter c in column k
  const count = new Array(width * 26).fill(0);
  for (const w of words)
    for (let k = 0; k < width; k++) count[k * 26 + w.charCodeAt(k) - 97]++;
  // dp[j]: ways to build target[:j] using the columns seen so far
  const dp = new Array(t + 1).fill(0);
  dp[0] = 1;
  for (let k = 0; k < width; k++) {
    // go backwards so column k is used at most once per way
    for (let j = Math.min(k + 1, t); j >= 1; j--) {
      const c = count[k * 26 + target.charCodeAt(j - 1) - 97];
      if (c) dp[j] = (dp[j] + dp[j - 1] * c) % MOD; // < 2^53: dp < 1e9+7, c <= 1000
    }
  }
  return dp[t];
};

module.exports = { numWays };
