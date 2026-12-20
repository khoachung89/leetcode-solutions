/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function (s) {
  const vowels = new Set("aeiouAEIOU");
  const chars = s.split(""); // strings are immutable, so work on an array
  let i = 0;
  let j = chars.length - 1;
  while (i < j) {
    if (!vowels.has(chars[i])) i++;
    else if (!vowels.has(chars[j])) j--;
    else {
      [chars[i], chars[j]] = [chars[j], chars[i]];
      i++;
      j--;
    }
  }
  return chars.join("");
};

module.exports = { reverseVowels };
