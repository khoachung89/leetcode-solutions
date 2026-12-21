/**
 * @param {string} s
 * @return {string}
 */
var findValidPair = function (s) {
  const cnt = new Array(10).fill(0);
  for (const ch of s) cnt[ch.charCodeAt(0) - 48]++;
  for (let i = 0; i + 1 < s.length; i++) {
    const a = s.charCodeAt(i) - 48, b = s.charCodeAt(i + 1) - 48;
    if (a !== b && cnt[a] === a && cnt[b] === b) return s[i] + s[i + 1];
  }
  return "";
};

module.exports = { findValidPair };
