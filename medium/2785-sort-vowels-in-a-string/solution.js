/**
 * @param {string} s
 * @return {string}
 */
var sortVowels = function (s) {
  const isVowel = (ch) => "aeiouAEIOU".includes(ch);
  // Collect the vowels and sort them by character code (uppercase first).
  const picked = [...s].filter(isVowel).sort();
  const chars = [...s];
  let k = 0;
  for (let i = 0; i < chars.length; i++) {
    if (isVowel(chars[i])) chars[i] = picked[k++];
  }
  return chars.join("");
};

module.exports = { sortVowels };
