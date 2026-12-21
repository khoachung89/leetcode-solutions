/**
 * @param {string} word
 * @return {boolean}
 */
var isValid = function (word) {
  if (word.length < 3) return false;
  let vowel = false, consonant = false;
  for (const ch of word) {
    if (/[a-zA-Z]/.test(ch)) {
      if ("aeiouAEIOU".includes(ch)) vowel = true;
      else consonant = true;
    } else if (!(ch >= "0" && ch <= "9")) {
      return false;
    }
  }
  return vowel && consonant;
};

module.exports = { isValid };
