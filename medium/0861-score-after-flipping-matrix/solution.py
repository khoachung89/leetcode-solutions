from typing import List


class Solution:
    def matrixScore(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        # Column 0: flip every row that starts with 0, so all m rows start with 1.
        total = m * (1 << (n - 1))
        for j in range(1, n):
            # A cell ends up 1 when it equals its row's first cell (the row is flipped otherwise).
            ones = sum(1 for i in range(m) if grid[i][j] == grid[i][0])
            # Flip the column too if that gives more 1s.
            total += max(ones, m - ones) * (1 << (n - 1 - j))
        return total
