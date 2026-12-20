from collections import Counter
from typing import List


class Solution:
    def findLucky(self, arr: List[int]) -> int:
        freq = Counter(arr)
        best = -1
        for value, times in freq.items():
            if value == times and value > best:
                best = value
        return best
