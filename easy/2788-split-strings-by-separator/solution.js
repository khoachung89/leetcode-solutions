/**
 * @param {string[]} words
 * @param {character} separator
 * @return {string[]}
 */
var splitWordsBySeparator = function (words, separator) {
  const result = [];
  for (const w of words) {
    for (const part of w.split(separator)) {
      if (part.length > 0) result.push(part); // drop the empty pieces
    }
  }
  return result;
};

module.exports = { splitWordsBySeparator };
