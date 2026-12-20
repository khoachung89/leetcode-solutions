from typing import List


class MagicDictionary:
    """Count every wildcard pattern (one letter replaced by '*') over the dictionary's words.
    A search word matches if some pattern of it is shared by a dictionary word other than itself."""

    def __init__(self):
        self.patterns = {}  # pattern -> number of distinct words that produce it
        self.words = set()

    def buildDict(self, dictionary: List[str]) -> None:
        for w in dictionary:
            if w in self.words:
                continue
            self.words.add(w)
            for i in range(len(w)):
                p = w[:i] + "*" + w[i + 1:]
                self.patterns[p] = self.patterns.get(p, 0) + 1

    def search(self, searchWord: str) -> bool:
        own = 1 if searchWord in self.words else 0  # the word itself matches every one of its patterns
        for i in range(len(searchWord)):
            p = searchWord[:i] + "*" + searchWord[i + 1:]
            if self.patterns.get(p, 0) > own:
                return True
        return False
