/**
 * @param {string[]} words
 * @return {number[]}
 */
var sumPrefixScores = function (words) {
  // Flat trie: next[node * 26 + letter] = child (0 = none), count[node] = words passing through node.
  let total = 1;
  for (const w of words) total += w.length;
  const next = new Int32Array(total * 26);
  const count = new Int32Array(total);
  let size = 1;
  for (const w of words) {
    let node = 0;
    for (let i = 0; i < w.length; i++) {
      const k = node * 26 + (w.charCodeAt(i) - 97);
      if (next[k] === 0) next[k] = size++;
      node = next[k];
      count[node]++;
    }
  }
  const result = [];
  for (const w of words) {
    let node = 0;
    let sum = 0;
    for (let i = 0; i < w.length; i++) {
      node = next[node * 26 + (w.charCodeAt(i) - 97)];
      sum += count[node]; // words that share this prefix of w
    }
    result.push(sum);
  }
  return result;
};

module.exports = { sumPrefixScores };
