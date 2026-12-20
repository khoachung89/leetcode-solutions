from typing import List


class Solution:
    def checkValidGrid(self, grid: List[List[int]]) -> bool:
        if grid[0][0] != 0:
            return False
        n = len(grid)
        pos = [None] * (n * n)
        for r in range(n):
            for c in range(n):
                pos[grid[r][c]] = (r, c)
        for k in range(1, n * n):
            dr = abs(pos[k][0] - pos[k - 1][0])
            dc = abs(pos[k][1] - pos[k - 1][1])
            if dr * dc != 2:
                return False
        return True
