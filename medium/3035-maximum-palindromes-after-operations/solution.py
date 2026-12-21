from collections import Counter
from typing import List


class Solution:
    def maxPalindromesAfterOperations(self, words: List[str]) -> int:
        counts = Counter(ch for w in words for ch in w)
        pairs = sum(c // 2 for c in counts.values())  # mirrored pairs available
        made = 0
        for length in sorted(len(w) for w in words):
            need = length // 2  # the middle of an odd word can be any leftover letter
            if need > pairs:
                break
            pairs -= need
            made += 1
        return made
