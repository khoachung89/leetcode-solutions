/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var numDistinct = function (s, t) {
  const n = t.length;
  // dp[j] = number of ways to form t[:j] from the part of s read so far.
  // Cells that grow past 2^53 can never feed the final answer (it fits in 32 bits),
  // so their rounding does not matter.
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1; // the empty prefix can always be formed, in exactly one way
  for (const c of s) {
    // Right to left, so dp[j - 1] still holds the value before this character.
    for (let j = n; j >= 1; j--) {
      if (t[j - 1] === c) dp[j] += dp[j - 1];
    }
  }
  return dp[n];
};

module.exports = { numDistinct };
