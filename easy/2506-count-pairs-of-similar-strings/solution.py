from typing import List


class Solution:
    def similarPairs(self, words: List[str]) -> int:
        count = {}  # letter-set mask -> words seen so far
        pairs = 0
        for w in words:
            mask = 0
            for ch in w:
                mask |= 1 << (ord(ch) - 97)
            pairs += count.get(mask, 0)
            count[mask] = count.get(mask, 0) + 1
        return pairs
