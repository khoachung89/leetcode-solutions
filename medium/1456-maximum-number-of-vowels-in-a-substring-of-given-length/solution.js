/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function (s, k) {
  const isVowel = (c) => "aeiou".includes(c);
  let count = 0;
  for (let i = 0; i < k; i++) if (isVowel(s[i])) count++; // first window
  let best = count;
  for (let i = k; i < s.length; i++) {
    // Slide: s[i] enters, s[i - k] leaves.
    if (isVowel(s[i])) count++;
    if (isVowel(s[i - k])) count--;
    if (count > best) best = count;
  }
  return best;
};

module.exports = { maxVowels };
