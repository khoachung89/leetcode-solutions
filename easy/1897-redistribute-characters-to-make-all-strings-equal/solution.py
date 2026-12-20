from typing import List


class Solution:
    def makeEqual(self, words: List[str]) -> bool:
        counts = [0] * 26
        for w in words:
            for ch in w:
                counts[ord(ch) - 97] += 1
        n = len(words)
        return all(c % n == 0 for c in counts)
