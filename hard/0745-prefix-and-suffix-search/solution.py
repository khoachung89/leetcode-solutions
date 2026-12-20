from typing import List


class WordFilter:
    def __init__(self, words: List[str]):
        # Every (prefix, suffix) pair of every word maps to the largest index.
        self.index = {}
        for i, w in enumerate(words):
            for p in range(len(w) + 1):
                pre = w[:p]
                for s in range(len(w) + 1):
                    self.index[pre + "#" + w[s:]] = i

    def f(self, pref: str, suff: str) -> int:
        return self.index.get(pref + "#" + suff, -1)
