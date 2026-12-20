/**
 * @param {string} pressedKeys
 * @return {number}
 */
var countTexts = function (pressedKeys) {
  const MOD = 1000000007;
  const n = pressedKeys.length;
  // dp[i] = number of messages that produce the first i key presses
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= n; i++) {
    const ch = pressedKeys[i - 1];
    const limit = ch === "7" || ch === "9" ? 4 : 3;
    let total = 0;
    // The last letter uses j presses of the same key (j = 1..limit).
    for (let j = 1; j <= limit; j++) {
      if (i - j < 0 || pressedKeys[i - j] !== ch) break;
      total += dp[i - j];
    }
    dp[i] = total % MOD;
  }
  return dp[n];
};

module.exports = { countTexts };
