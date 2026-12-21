/**
 * @param {string} s
 * @return {string[]}
 */
var partitionString = function (s) {
  // trie of the segments taken so far; a segment is new exactly when it needs a new trie node
  const root = new Map();
  let node = root;
  let start = 0;
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (node.has(ch)) {
      node = node.get(ch);
    } else {
      node.set(ch, new Map());
      out.push(s.slice(start, i + 1));
      start = i + 1;
      node = root;
    }
  }
  return out;
};

module.exports = { partitionString };
