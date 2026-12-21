from typing import List


class Solution:
    def minimumOperations(self, grid: List[List[int]]) -> int:
        ops = 0
        for c in range(len(grid[0])):
            prev = grid[0][c]
            for r in range(1, len(grid)):
                need = max(grid[r][c], prev + 1)  # smallest legal value for this cell
                ops += need - grid[r][c]
                prev = need
        return ops
