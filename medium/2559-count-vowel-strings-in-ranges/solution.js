/**
 * @param {string[]} words
 * @param {number[][]} queries
 * @return {number[]}
 */
var vowelStrings = function (words, queries) {
  const isVowel = (c) => "aeiou".includes(c);
  const prefix = new Array(words.length + 1).fill(0); // good words among words[0..i-1]
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const good = isVowel(w[0]) && isVowel(w[w.length - 1]);
    prefix[i + 1] = prefix[i] + (good ? 1 : 0);
  }
  return queries.map(([l, r]) => prefix[r + 1] - prefix[l]);
};

module.exports = { vowelStrings };
