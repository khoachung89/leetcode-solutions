from typing import List


class Solution:
    def matrixSum(self, nums: List[List[int]]) -> int:
        # Sort every row in descending order: step c removes column c of the sorted rows.
        rows = [sorted(r, reverse=True) for r in nums]
        width = max(len(r) for r in rows)
        total = 0
        for c in range(width):
            total += max(r[c] for r in rows if c < len(r))
        return total
