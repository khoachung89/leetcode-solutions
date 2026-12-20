class TrieNode {
  constructor() {
    this.children = new Map();
    this.total = 0; // sum of the values of every key that passes through this node
  }
}

// Trie whose nodes keep the sum of all values below them; an insert adds the change in value.
class MapSum {
  constructor() {
    this.root = new TrieNode();
    this.values = new Map(); // key -> its current value
  }

  insert(key, val) {
    const delta = val - (this.values.get(key) || 0);
    this.values.set(key, val);
    let node = this.root;
    for (const ch of key) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
      node.total += delta;
    }
  }

  sum(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return 0;
    }
    return node.total;
  }
}

module.exports = { MapSum };
