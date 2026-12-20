/**
 * @param {string} s
 * @return {string}
 */
var longestNiceSubstring = function (s) {
  if (s.length < 2) return "";
  const present = new Set(s);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const other = ch === ch.toLowerCase() ? ch.toUpperCase() : ch.toLowerCase();
    if (!present.has(other)) {
      const left = longestNiceSubstring(s.slice(0, i));
      const right = longestNiceSubstring(s.slice(i + 1));
      return left.length >= right.length ? left : right;
    }
  }
  return s;
};

module.exports = { longestNiceSubstring };
