from collections import Counter
from typing import List


class Solution:
    def canBeEqual(self, target: List[int], arr: List[int]) -> bool:
        # Reversals of length 2 are adjacent swaps, which can reach any ordering,
        # so only the multiset of values matters.
        return Counter(target) == Counter(arr)
