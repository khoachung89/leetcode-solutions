from typing import List


class Solution:
    def isAlienSorted(self, words: List[str], order: str) -> bool:
        rank = {ch: i for i, ch in enumerate(order)}
        for a, b in zip(words, words[1:]):
            for x, y in zip(a, b):
                if x != y:
                    # The first differing letter decides the pair.
                    if rank[x] > rank[y]:
                        return False
                    break
            else:
                # No difference within the shorter word: the shorter one must come first.
                if len(a) > len(b):
                    return False
        return True
