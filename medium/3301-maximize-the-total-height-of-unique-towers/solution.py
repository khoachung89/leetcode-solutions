from typing import List


class Solution:
    def maximumTotalSum(self, maximumHeight: List[int]) -> int:
        total = 0
        cap = float("inf")  # the next tower must stay below the previous height
        for h in sorted(maximumHeight, reverse=True):
            cur = min(h, cap)
            if cur <= 0:
                return -1
            total += cur
            cap = cur - 1
        return total
