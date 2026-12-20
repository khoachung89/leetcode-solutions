/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
var replaceWords = function (dictionary, sentence) {
  const trie = { children: new Map(), isEnd: false };
  for (const root of dictionary) {
    let node = trie;
    for (const ch of root) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), isEnd: false });
      node = node.children.get(ch);
    }
    node.isEnd = true; // a root word finishes here
  }
  const shortestRoot = (word) => {
    let node = trie;
    for (let i = 0; i < word.length; i++) {
      node = node.children.get(word[i]);
      if (!node) return word; // no root is a prefix of this word
      if (node.isEnd) return word.slice(0, i + 1); // first root met is the shortest
    }
    return word;
  };
  return sentence.split(" ").map(shortestRoot).join(" ");
};

module.exports = { replaceWords };
