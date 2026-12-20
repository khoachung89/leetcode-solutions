/**
 * @param {string} s
 * @return {character}
 */
var repeatedCharacter = function (s) {
  let seen = 0; // bit i set once letter i has appeared
  for (let i = 0; i < s.length; i++) {
    const bit = 1 << (s.charCodeAt(i) - 97);
    if (seen & bit) return s[i];
    seen |= bit;
  }
  return "";
};

module.exports = { repeatedCharacter };
