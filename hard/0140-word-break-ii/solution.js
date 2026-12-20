/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {string[]}
 */
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict);
  const n = s.length;
  const memo = new Map();

  // All ways to split the suffix s[start..] into words.
  const sentencesFrom = (start) => {
    if (start === n) return [""];
    if (memo.has(start)) return memo.get(start);
    const result = [];
    for (let end = start + 1; end <= n; end++) {
      const word = s.slice(start, end);
      if (!words.has(word)) continue;
      for (const rest of sentencesFrom(end)) result.push(rest ? word + " " + rest : word);
    }
    memo.set(start, result);
    return result;
  };

  return sentencesFrom(0);
};

module.exports = { wordBreak };
