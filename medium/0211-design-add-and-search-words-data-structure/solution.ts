class TrieNode {
  children = new Map<string, TrieNode>(); // letter -> child node
  isWord = false; // a word ends exactly here
}

export class WordDictionary {
  private root = new TrieNode();

  addWord(word: string): void {
    let node = this.root;
    for (const ch of word) {
      let child = node.children.get(ch);
      if (!child) {
        child = new TrieNode();
        node.children.set(ch, child);
      }
      node = child;
    }
    node.isWord = true;
  }

  search(word: string): boolean {
    // Depth-first search: a letter follows one edge, '.' tries every child.
    const dfs = (node: TrieNode, i: number): boolean => {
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
