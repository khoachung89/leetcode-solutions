/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  const words = [];
  let i = s.length - 1;
  while (i >= 0) {
    while (i >= 0 && s[i] === " ") i--;
    if (i < 0) break;
    const j = i; // last character of the word
    while (i >= 0 && s[i] !== " ") i--;
    words.push(s.slice(i + 1, j + 1));
  }
  return words.join(" ");
};

module.exports = { reverseWords };
