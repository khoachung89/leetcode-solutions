/**
 * @param {string} text
 * @param {string} first
 * @param {string} second
 * @return {string[]}
 */
var findOcurrences = function (text, first, second) {
  const words = text.split(" ");
  const result = [];
  // Slide a window of three words; keep the third when the first two match.
  for (let i = 0; i + 2 < words.length; i++) {
    if (words[i] === first && words[i + 1] === second) result.push(words[i + 2]);
  }
  return result;
};

module.exports = { findOcurrences };
