/**
 * @param {string[]} words
 * @return {number}
 */
var countPrefixSuffixPairs = function (words) {
  // Trie keyed by (w[k], w[len - 1 - k]): walking a word's path visits exactly
  // the earlier words that are both its prefix and its suffix.
  const children = [new Map()];
  const ends = [0]; // how many earlier words end at each node
  let total = 0;
  for (const w of words) {
    let node = 0;
    const n = w.length;
    for (let k = 0; k < n; k++) {
      const key = w.charCodeAt(k) * 32 + w.charCodeAt(n - 1 - k) - 97;
      let nxt = children[node].get(key);
      if (nxt === undefined) {
        nxt = children.length;
        children[node].set(key, nxt);
        children.push(new Map());
        ends.push(0);
      }
      node = nxt;
      total += ends[node];
    }
    ends[node]++;
  }
  return total;
};

module.exports = { countPrefixSuffixPairs };
