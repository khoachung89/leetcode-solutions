/**
 * @param {string} word
 * @return {string}
 */
var compressedString = function (word) {
  const parts = [];
  const n = word.length;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && j - i < 9 && word[j] === word[i]) j++;
    parts.push(String(j - i) + word[i]);
    i = j;
  }
  return parts.join("");
};

module.exports = { compressedString };
