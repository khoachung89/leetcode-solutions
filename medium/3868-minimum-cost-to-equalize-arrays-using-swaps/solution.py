from collections import Counter
from typing import List


class Solution:
    def minCost(self, nums1: List[int], nums2: List[int]) -> int:
        total = Counter(nums1) + Counter(nums2)
        in_first = Counter(nums1)
        moves = 0
        for value, c in total.items():
            if c % 2 == 1:
                return -1  # cannot split this value evenly
            # nums1 must end with c / 2 copies; each surplus copy has to cross once.
            moves += max(0, in_first[value] - c // 2)
        return moves
