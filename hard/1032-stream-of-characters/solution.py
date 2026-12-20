from collections import deque
from typing import List


class StreamChecker:
    def __init__(self, words: List[str]):
        # Trie of the words written backwards: a query reads the stream from its newest letter.
        self.root = {}
        self.longest = 0
        for w in words:
            node = self.root
            for ch in reversed(w):
                node = node.setdefault(ch, {})
            node["$"] = True  # a word ends here
            self.longest = max(self.longest, len(w))
        self.recent = deque(maxlen=self.longest)  # only the last `longest` letters matter

    def query(self, letter: str) -> bool:
        self.recent.appendleft(letter)
        node = self.root
        for ch in self.recent:  # newest first
            node = node.get(ch)
            if node is None:
                return False
            if "$" in node:
                return True
        return False
