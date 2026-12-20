from typing import List


class Solution:
    def deleteGreatestValue(self, grid: List[List[int]]) -> int:
        rows = [sorted(r) for r in grid]
        total = 0
        for c in range(len(rows[0])):
            total += max(r[c] for r in rows)
        return total
