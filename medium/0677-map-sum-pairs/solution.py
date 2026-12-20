class _TrieNode:
    __slots__ = ("children", "total")

    def __init__(self):
        self.children = {}
        self.total = 0  # sum of the values of every key that passes through this node


class MapSum:
    """Trie whose nodes keep the sum of all values below them; an insert adds the change in value."""

    def __init__(self):
        self.root = _TrieNode()
        self.values = {}  # key -> its current value

    def insert(self, key: str, val: int) -> None:
        delta = val - self.values.get(key, 0)
        self.values[key] = val
        node = self.root
        for ch in key:
            node = node.children.setdefault(ch, _TrieNode())
            node.total += delta

    def sum(self, prefix: str) -> int:
        node = self.root
        for ch in prefix:
            node = node.children.get(ch)
            if node is None:
                return 0
        return node.total
