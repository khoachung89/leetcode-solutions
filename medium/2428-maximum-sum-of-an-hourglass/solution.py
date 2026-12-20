from typing import List


class Solution:
    def maxSum(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        best = 0
        for i in range(m - 2):
            top, mid, bot = grid[i], grid[i + 1], grid[i + 2]
            for j in range(n - 2):
                s = (top[j] + top[j + 1] + top[j + 2]
                     + mid[j + 1]
                     + bot[j] + bot[j + 1] + bot[j + 2])
                if s > best:
                    best = s
        return best
