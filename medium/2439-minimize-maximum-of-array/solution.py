from typing import List


class Solution:
    def minimizeArrayValue(self, nums: List[int]) -> int:
        # Values can only move left, so the first i+1 cells can at best share
        # their total evenly: the answer is the largest ceil(prefix / length).
        best = 0
        prefix = 0
        for i, x in enumerate(nums):
            prefix += x
            best = max(best, (prefix + i) // (i + 1))
        return best
