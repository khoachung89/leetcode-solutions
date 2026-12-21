/**
 * @param {string} source
 * @param {string} pattern
 * @param {number[]} targetIndices
 * @return {number}
 */
var maxRemovals = function (source, pattern, targetIndices) {
  const m = pattern.length;
  const removable = new Array(source.length).fill(0);
  for (const i of targetIndices) removable[i] = 1;
  // dp[j]: most removals so far while pattern[0..j) is matched by the kept characters
  const dp = new Array(m + 1).fill(-Infinity);
  dp[0] = 0;
  for (let i = 0; i < source.length; i++) {
    const t = removable[i];
    for (let j = m; j >= 1; j--) { // right to left so dp[j - 1] is still the old value
      const skip = dp[j] + t; // do not use source[i] for the pattern (remove it if allowed)
      dp[j] = pattern[j - 1] === source[i] ? Math.max(skip, dp[j - 1]) : skip;
    }
    dp[0] += t;
  }
  return dp[m];
};

module.exports = { maxRemovals };
