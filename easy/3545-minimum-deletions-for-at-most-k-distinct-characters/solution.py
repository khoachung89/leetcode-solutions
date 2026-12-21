from collections import Counter


class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        freq = sorted(Counter(s).values())
        extra = len(freq) - k
        return sum(freq[:extra]) if extra > 0 else 0
