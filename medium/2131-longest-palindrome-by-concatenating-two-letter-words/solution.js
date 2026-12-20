/**
 * @param {string[]} words
 * @return {number}
 */
var longestPalindrome = function (words) {
  const count = new Map();
  for (const w of words) count.set(w, (count.get(w) || 0) + 1);
  let length = 0;
  let hasCenter = false;
  for (const [w, c] of count) {
    if (w[0] === w[1]) {
      length += Math.floor(c / 2) * 4;
      if (c % 2 === 1) hasCenter = true;
    } else if (w[0] < w[1]) {
      const rev = w[1] + w[0];
      length += Math.min(c, count.get(rev) || 0) * 4;
    }
  }
  return length + (hasCenter ? 2 : 0);
};

module.exports = { longestPalindrome };
