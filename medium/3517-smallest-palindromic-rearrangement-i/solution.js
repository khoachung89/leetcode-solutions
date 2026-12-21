/**
 * @param {string} s
 * @return {string}
 */
var smallestPalindrome = function (s) {
  const n = s.length;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < n >> 1; i++) cnt[s.charCodeAt(i) - 97]++; // half of every letter
  let half = "";
  for (let c = 0; c < 26; c++) half += String.fromCharCode(97 + c).repeat(cnt[c]);
  const mid = n % 2 ? s[n >> 1] : "";
  return half + mid + [...half].reverse().join("");
};

module.exports = { smallestPalindrome };
