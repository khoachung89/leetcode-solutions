from collections import Counter


class Solution:
    def maxDifference(self, s: str) -> int:
        freq = Counter(s).values()
        max_odd = max(v for v in freq if v % 2 == 1)
        min_even = min(v for v in freq if v % 2 == 0)
        return max_odd - min_even
