/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var shortestCommonSupersequence = function (str1, str2) {
  const m = str1.length;
  const n = str2.length;
  // dp[i][j] = length of the LCS of the suffixes str1[i:] and str2[j:]
  const dp = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = str1[i] === str2[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  // walk forward: a shared LCS character is written once, every other character once each
  const out = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (str1[i] === str2[j]) {
      out.push(str1[i]);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push(str1[i++]); // str1[i] is not in the LCS we follow
    } else {
      out.push(str2[j++]);
    }
  }
  return out.join("") + str1.slice(i) + str2.slice(j);
};

module.exports = { shortestCommonSupersequence };
