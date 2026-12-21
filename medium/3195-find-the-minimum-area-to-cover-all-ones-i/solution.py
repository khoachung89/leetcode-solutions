from typing import List


class Solution:
    def minimumArea(self, grid: List[List[int]]) -> int:
        top, bottom, left, right = len(grid), -1, len(grid[0]), -1
        for r, row in enumerate(grid):
            for c, v in enumerate(row):
                if v == 1:
                    top, bottom = min(top, r), max(bottom, r)
                    left, right = min(left, c), max(right, c)
        return (bottom - top + 1) * (right - left + 1)
