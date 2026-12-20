/**
 * @param {string[]} words
 * @return {number}
 */
var minimumLengthEncoding = function (words) {
  // A word that is a suffix of another word can hide inside it for free.
  const keep = new Set(words);
  for (const word of words) {
    for (let k = 1; k < word.length; k++) keep.delete(word.slice(k)); // proper suffixes
  }
  // Each remaining word costs its length plus one '#'.
  let total = 0;
  for (const word of keep) total += word.length + 1;
  return total;
};

module.exports = { minimumLengthEncoding };
