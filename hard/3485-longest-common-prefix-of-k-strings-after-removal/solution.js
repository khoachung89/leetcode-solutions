/**
 * @param {string[]} words
 * @param {number} k
 * @return {number[]}
 */
var longestCommonPrefix = function (words, k) {
  const children = [new Map()]; // trie node -> (char -> child)
  const count = [0]; // how many words pass through each node
  const depthOf = [0];
  let maxLen = 0;
  for (const w of words) {
    maxLen = Math.max(maxLen, w.length);
    let v = 0;
    for (const ch of w) {
      let nxt = children[v].get(ch);
      if (nxt === undefined) {
        nxt = children.length;
        children[v].set(ch, nxt);
        children.push(new Map());
        count.push(0);
        depthOf.push(depthOf[v] + 1);
      }
      v = nxt;
      count[v]++;
    }
  }
  // strong[L]: number of nodes at depth L shared by at least k words
  const strong = new Array(maxLen + 1).fill(0);
  for (let v = 1; v < children.length; v++) if (count[v] >= k) strong[depthOf[v]]++;
  let best = 0;
  for (let L = maxLen; L > 0; L--) {
    if (strong[L] > 0) {
      best = L;
      break;
    }
  }
  return words.map((w) => {
    if (best > w.length) return best; // the deepest strong node is off this word's path
    let res = 0, v = 0;
    for (let L = 1; L <= w.length; L++) {
      v = children[v].get(w[L - 1]);
      // after removing w, this node loses one word
      const alive = strong[L] - (count[v] === k ? 1 : 0);
      if (alive <= 0) break; // deeper depths cannot be alive either
      res = L;
    }
    return res;
  });
};

module.exports = { longestCommonPrefix };
