/**
 * @param {string} s
 * @return {string}
 */
var sortString = function (s) {
  const count = new Array(26).fill(0);
  for (const ch of s) count[ch.charCodeAt(0) - 97]++;
  const out = [];
  // Alternate an upward sweep a..z and a downward sweep z..a,
  // taking one copy of every letter that still has copies left.
  while (out.length < s.length) {
    for (let i = 0; i < 26; i++) {
      if (count[i] > 0) { count[i]--; out.push(String.fromCharCode(97 + i)); }
    }
    for (let i = 25; i >= 0; i--) {
      if (count[i] > 0) { count[i]--; out.push(String.fromCharCode(97 + i)); }
    }
  }
  return out.join("");
};

module.exports = { sortString };
