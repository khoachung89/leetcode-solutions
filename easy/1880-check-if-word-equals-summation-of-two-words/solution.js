/**
 * @param {string} firstWord
 * @param {string} secondWord
 * @param {string} targetWord
 * @return {boolean}
 */
var isSumEqual = function (firstWord, secondWord, targetWord) {
  const value = (word) => {
    let v = 0;
    for (const ch of word) v = v * 10 + (ch.charCodeAt(0) - 97); // 'a' -> 0, ..., 'j' -> 9
    return v;
  };
  return value(firstWord) + value(secondWord) === value(targetWord);
};

module.exports = { isSumEqual };
