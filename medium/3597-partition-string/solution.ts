type TrieNode = Map<string, TrieNode>;

export function partitionString(s: string): string[] {
  // trie of the segments taken so far; a segment is new exactly when it needs a new trie node
  const root: TrieNode = new Map();
  let node = root;
  let start = 0;
  const out: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const next = node.get(ch);
    if (next !== undefined) {
      node = next;
    } else {
      node.set(ch, new Map());
      out.push(s.slice(start, i + 1));
      start = i + 1;
      node = root;
    }
  }
  return out;
}
