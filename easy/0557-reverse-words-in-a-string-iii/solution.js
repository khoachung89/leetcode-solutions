/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  // Words are separated by single spaces: reverse each one in place.
  const chars = s.split("");
  let start = 0;
  for (let i = 0; i <= chars.length; i++) {
    if (i === chars.length || chars[i] === " ") {
      for (let lo = start, hi = i - 1; lo < hi; lo++, hi--) [chars[lo], chars[hi]] = [chars[hi], chars[lo]];
      start = i + 1;
    }
  }
  return chars.join("");
};

module.exports = { reverseWords };
