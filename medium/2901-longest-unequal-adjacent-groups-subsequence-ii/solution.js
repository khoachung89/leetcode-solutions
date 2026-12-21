/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
var getWordsInLongestSubsequence = function (words, groups) {
  const n = words.length;
  const oneApart = (a, b) => {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let k = 0; k < a.length; k++) {
      if (a[k] !== b[k] && ++diff > 1) return false;
    }
    return diff === 1;
  };
  const dp = new Array(n).fill(1); // dp[i]: longest valid subsequence ending at word i
  const parent = new Array(n).fill(-1); // previous word in that subsequence
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (groups[i] !== groups[j] && dp[j] + 1 > dp[i] && oneApart(words[i], words[j])) {
        dp[i] = dp[j] + 1;
        parent[i] = j;
      }
    }
  }
  let best = 0;
  for (let i = 1; i < n; i++) if (dp[i] > dp[best]) best = i;
  const result = [];
  for (let i = best; i !== -1; i = parent[i]) result.push(words[i]);
  return result.reverse();
};

module.exports = { getWordsInLongestSubsequence };
