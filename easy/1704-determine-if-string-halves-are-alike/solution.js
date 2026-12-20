/**
 * @param {string} s
 * @return {boolean}
 */
var halvesAreAlike = function (s) {
  const vowels = new Set("aeiouAEIOU");
  const half = s.length / 2;
  let balance = 0; // +1 for a vowel in the first half, -1 in the second
  for (let i = 0; i < s.length; i++) {
    if (vowels.has(s[i])) balance += i < half ? 1 : -1;
  }
  return balance === 0;
};

module.exports = { halvesAreAlike };
