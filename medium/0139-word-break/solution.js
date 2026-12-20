/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict);
  const lengths = [...new Set(wordDict.map((w) => w.length))].sort((a, b) => a - b);
  const n = s.length;
  // ok[i] is true when the prefix s[0..i) can be split into dictionary words
  const ok = new Array(n + 1).fill(false);
  ok[0] = true;
  for (let i = 1; i <= n; i++) {
    for (const len of lengths) {
      if (len > i) break;
      if (ok[i - len] && words.has(s.slice(i - len, i))) {
        ok[i] = true;
        break;
      }
    }
  }
  return ok[n];
};

module.exports = { wordBreak };
