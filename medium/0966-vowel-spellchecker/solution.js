/**
 * @param {string[]} wordlist
 * @param {string[]} queries
 * @return {string[]}
 */
var spellchecker = function (wordlist, queries) {
  // Any vowel may stand for any other, so blank them all out.
  const devowel = (word) => word.replace(/[aeiou]/g, "*");

  const exact = new Set(wordlist);
  const byLower = new Map(); // lowercase form -> first word with that form
  const byShape = new Map(); // lowercase, vowels masked -> first word with that shape
  for (const word of wordlist) {
    const low = word.toLowerCase();
    if (!byLower.has(low)) byLower.set(low, word);
    const shape = devowel(low);
    if (!byShape.has(shape)) byShape.set(shape, word);
  }

  return queries.map((q) => {
    if (exact.has(q)) return q;
    const low = q.toLowerCase();
    if (byLower.has(low)) return byLower.get(low);
    return byShape.get(devowel(low)) ?? "";
  });
};

module.exports = { spellchecker };
