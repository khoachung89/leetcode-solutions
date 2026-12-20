/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
  let start = 0;
  let length = 0;
  const expand = (lo, hi) => {
    // Grow outwards while both ends match.
    while (lo >= 0 && hi < s.length && s[lo] === s[hi]) {
      lo--;
      hi++;
    }
    if (hi - lo - 1 > length) {
      start = lo + 1;
      length = hi - lo - 1;
    }
  };
  for (let c = 0; c < s.length; c++) {
    expand(c, c); // odd length, centre on a character
    expand(c, c + 1); // even length, centre between two characters
  }
  return s.substring(start, start + length);
};

module.exports = { longestPalindrome };
