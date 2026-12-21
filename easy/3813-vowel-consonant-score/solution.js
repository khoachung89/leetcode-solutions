/**
 * @param {string} s
 * @return {number}
 */
var vowelConsonantScore = function (s) {
  let vowels = 0;
  let consonants = 0;
  for (const ch of s) {
    if (ch >= "a" && ch <= "z") {
      if ("aeiou".includes(ch)) vowels++;
      else consonants++;
    }
  }
  return consonants > 0 ? Math.floor(vowels / consonants) : 0;
};

module.exports = { vowelConsonantScore };
