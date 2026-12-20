from typing import List


class Solution:
    def goodSubsetofBinaryMatrix(self, grid: List[List[int]]) -> List[int]:
        first = {}  # row bitmask -> smallest row index with that mask
        for i, row in enumerate(grid):
            mask = 0
            for j, bit in enumerate(row):
                mask |= bit << j
            if mask == 0:
                return [i]          # an all-zero row is good on its own
            first.setdefault(mask, i)
        # With at most 5 columns there are at most 32 distinct masks: try every pair.
        for a, i in first.items():
            for b, j in first.items():
                if a & b == 0:
                    return sorted([i, j])
        return []
