/**
 * @param {string} word
 * @return {number}
 */
var numDifferentIntegers = function (word) {
  const seen = new Set();
  const isDigit = (c) => c >= "0" && c <= "9";
  const n = word.length;
  let i = 0;
  while (i < n) {
    if (!isDigit(word[i])) {
      i++;
      continue;
    }
    let j = i;
    while (j < n && isDigit(word[j])) j++;
    while (i < j - 1 && word[i] === "0") i++; // drop leading zeros, keep one digit
    seen.add(word.slice(i, j));
    i = j;
  }
  return seen.size;
};

module.exports = { numDifferentIntegers };
