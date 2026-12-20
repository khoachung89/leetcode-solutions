class _TrieNode:
    __slots__ = ("children", "is_word")

    def __init__(self):
        self.children = {}  # letter -> child node
        self.is_word = False  # a word ends exactly here


class WordDictionary:
    def __init__(self):
        self.root = _TrieNode()

    def addWord(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, _TrieNode())
        node.is_word = True

    def search(self, word: str) -> bool:
        # Depth-first search: a letter follows one edge, '.' tries every child.
        def dfs(node: _TrieNode, i: int) -> bool:
            if i == len(word):
                return node.is_word
            ch = word[i]
            if ch == ".":
                return any(dfs(child, i + 1) for child in node.children.values())
            child = node.children.get(ch)
            return child is not None and dfs(child, i + 1)

        return dfs(self.root, 0)
