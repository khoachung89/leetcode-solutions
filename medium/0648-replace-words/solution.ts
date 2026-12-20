interface TrieNode {
  children: Map<string, TrieNode>;
  isEnd: boolean;
}

export function replaceWords(dictionary: string[], sentence: string): string {
  const trie: TrieNode = { children: new Map(), isEnd: false };
  for (const root of dictionary) {
    let node = trie;
    for (const ch of root) {
      let next = node.children.get(ch);
      if (!next) {
        next = { children: new Map(), isEnd: false };
        node.children.set(ch, next);
      }
      node = next;
    }
    node.isEnd = true; // a root word finishes here
  }
  const shortestRoot = (word: string): string => {
    let node: TrieNode | undefined = trie;
    for (let i = 0; i < word.length; i++) {
      node = node.children.get(word[i]);
      if (!node) return word; // no root is a prefix of this word
      if (node.isEnd) return word.slice(0, i + 1); // first root met is the shortest
    }
    return word;
  };
  return sentence.split(" ").map(shortestRoot).join(" ");
}
