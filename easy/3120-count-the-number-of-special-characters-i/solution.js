/**
 * @param {string} word
 * @return {number}
 */
var numberOfSpecialChars = function (word) {
  const seen = new Set(word);
  let count = 0;
  for (let i = 0; i < 26; i++) {
    const lower = String.fromCharCode(97 + i);
    if (seen.has(lower) && seen.has(lower.toUpperCase())) count++;
  }
  return count;
};

module.exports = { numberOfSpecialChars };
