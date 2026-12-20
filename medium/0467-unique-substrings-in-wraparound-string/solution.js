/**
 * @param {string} s
 * @return {number}
 */
var findSubstringInWraproundString = function (s) {
  // longest[c]: length of the longest valid run ending with letter c; it equals the
  // number of distinct valid substrings that end with c.
  const longest = new Array(26).fill(0);
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = s.charCodeAt(i) - 97;
    if (i > 0 && (cur - (s.charCodeAt(i - 1) - 97) + 26) % 26 === 1) run++;
    else run = 1;
    if (run > longest[cur]) longest[cur] = run;
  }
  return longest.reduce((a, b) => a + b, 0);
};

module.exports = { findSubstringInWraproundString };
