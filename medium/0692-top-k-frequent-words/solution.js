/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
var topKFrequent = function (words, k) {
  const count = new Map();
  for (const w of words) count.set(w, (count.get(w) || 0) + 1);
  // Order: higher count first, then alphabetical (plain code-unit comparison).
  const unique = [...count.keys()];
  unique.sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : a > b ? 1 : 0));
  return unique.slice(0, k);
};

module.exports = { topKFrequent };
