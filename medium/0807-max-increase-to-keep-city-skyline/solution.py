from typing import List


class Solution:
    def maxIncreaseKeepingSkyline(self, grid: List[List[int]]) -> int:
        row_max = [max(row) for row in grid]
        col_max = [max(col) for col in zip(*grid)]
        total = 0
        for r, row in enumerate(grid):
            for c, h in enumerate(row):
                total += min(row_max[r], col_max[c]) - h  # tallest height both views allow
        return total
