/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var isScramble = function (s1, s2) {
  const n = s1.length;
  if (n !== s2.length) return false;
  // dp[length][i][j]: s1[i..i+length) can be scrambled into s2[j..j+length)
  const dp = Array.from({ length: n + 1 }, () => Array.from({ length: n }, () => new Array(n).fill(false)));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) dp[1][i][j] = s1[i] === s2[j];
  }
  for (let length = 2; length <= n; length++) {
    for (let i = 0; i + length <= n; i++) {
      for (let j = 0; j + length <= n; j++) {
        for (let k = 1; k < length; k++) {
          // size of the first piece of s1; pieces kept in order, or swapped
          if (
            (dp[k][i][j] && dp[length - k][i + k][j + k]) ||
            (dp[k][i][j + length - k] && dp[length - k][i + k][j])
          ) {
            dp[length][i][j] = true;
            break;
          }
        }
      }
    }
  }
  return dp[n][0][0];
};

module.exports = { isScramble };
