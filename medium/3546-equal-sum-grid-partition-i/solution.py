from typing import List


class Solution:
    def canPartitionGrid(self, grid: List[List[int]]) -> bool:
        m, n = len(grid), len(grid[0])
        total = sum(map(sum, grid))
        if total % 2:
            return False
        half = total // 2
        acc = 0
        for i in range(m - 1):  # horizontal cut below row i
            acc += sum(grid[i])
            if acc == half:
                return True
        acc = 0
        for j in range(n - 1):  # vertical cut right of column j
            acc += sum(grid[i][j] for i in range(m))
            if acc == half:
                return True
        return False
