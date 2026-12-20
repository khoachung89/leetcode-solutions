/**
 * @param {string} word
 * @return {boolean}
 */
var detectCapitalUse = function (word) {
  let caps = 0;
  for (const ch of word) if (ch >= "A" && ch <= "Z") caps++;
  const firstUpper = word[0] >= "A" && word[0] <= "Z";
  // All capitals, no capitals, or exactly one capital that is the first letter.
  return caps === word.length || caps === 0 || (caps === 1 && firstUpper);
};

module.exports = { detectCapitalUse };
