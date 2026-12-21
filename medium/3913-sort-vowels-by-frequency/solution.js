/**
 * @param {string} s
 * @return {string}
 */
var sortVowels = function (s) {
  const isVowel = (ch) => "aeiou".includes(ch);
  const freq = new Map();
  const first = new Map();
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (!isVowel(ch)) continue;
    freq.set(ch, (freq.get(ch) || 0) + 1);
    if (!first.has(ch)) first.set(ch, i);
  }
  const order = [...freq.keys()].sort(
    (x, y) => freq.get(y) - freq.get(x) || first.get(x) - first.get(y),
  );
  // The vowel slots are refilled with each vowel repeated freq times, in order.
  const fill = order.map((v) => v.repeat(freq.get(v))).join("");
  const result = s.split("");
  let j = 0;
  for (let i = 0; i < result.length; i++) {
    if (isVowel(result[i])) result[i] = fill[j++];
  }
  return result.join("");
};

module.exports = { sortVowels };
