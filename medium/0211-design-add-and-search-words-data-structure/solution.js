class TrieNode {
  constructor() {
    this.children = new Map(); // letter -> child node
    this.isWord = false; // a word ends exactly here
  }
}

class WordDictionary {
  constructor() {
    this.root = new TrieNode();
  }

  /**
   * @param {string} word
   * @return {void}
   */
  addWord(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
    }
    node.isWord = true;
  }

  /**
   * @param {string} word
   * @return {boolean}
   */
  search(word) {
    // Depth-first search: a letter follows one edge, '.' tries every child.
    const dfs = (node, i) => {
      if (i === word.length) return node.isWord;
      const ch = word[i];
      if (ch === ".") {
        for (const child of node.children.values()) if (dfs(child, i + 1)) return true;
        return false;
      }
      const child = node.children.get(ch);
      return child !== undefined && dfs(child, i + 1);
    };
    return dfs(this.root, 0);
  }
}

module.exports = { WordDictionary };
