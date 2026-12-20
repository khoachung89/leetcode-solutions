class TrieNode {
  children = new Map<string, TrieNode>();
  total = 0; // sum of the values of every key that passes through this node
}

// Trie whose nodes keep the sum of all values below them; an insert adds the change in value.
export class MapSum {
  private root = new TrieNode();
  private values = new Map<string, number>(); // key -> its current value

  insert(key: string, val: number): void {
    const delta = val - (this.values.get(key) ?? 0);
    this.values.set(key, val);
    let node = this.root;
    for (const ch of key) {
      let next = node.children.get(ch);
      if (!next) {
        next = new TrieNode();
        node.children.set(ch, next);
      }
      node = next;
      node.total += delta;
    }
  }

  sum(prefix: string): number {
    let node: TrieNode | undefined = this.root;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return 0;
    }
    return node.total;
  }
}
