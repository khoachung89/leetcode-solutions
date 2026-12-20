from typing import List


class Solution:
    def maxMoves(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        reach = [True] * m  # cells of the current column that some path can reach
        for c in range(1, n):
            nxt = [False] * m
            for r in range(m):
                for pr in (r - 1, r, r + 1):
                    if 0 <= pr < m and reach[pr] and grid[pr][c - 1] < grid[r][c]:
                        nxt[r] = True
                        break
            if not any(nxt):
                return c - 1
            reach = nxt
        return n - 1
