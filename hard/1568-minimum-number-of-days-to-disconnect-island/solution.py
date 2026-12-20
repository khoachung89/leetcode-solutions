import sys
from typing import List


class Solution:
    def minDays(self, grid: List[List[int]]) -> int:
        sys.setrecursionlimit(10000)
        m, n = len(grid), len(grid[0])
        land = [(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1]
        if not land:
            return 0
        disc = [[-1] * n for _ in range(m)]
        low = [[0] * n for _ in range(m)]
        timer = 0
        found = False  # an articulation point exists

        def dfs(r: int, c: int, pr: int, pc: int) -> None:
            nonlocal timer, found
            disc[r][c] = low[r][c] = timer
            timer += 1
            children = 0
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if not (0 <= nr < m and 0 <= nc < n) or grid[nr][nc] == 0:
                    continue
                if (nr, nc) == (pr, pc):
                    continue
                if disc[nr][nc] == -1:
                    children += 1
                    dfs(nr, nc, r, c)
                    low[r][c] = min(low[r][c], low[nr][nc])
                    if pr != -1 and low[nr][nc] >= disc[r][c]:
                        found = True
                else:
                    low[r][c] = min(low[r][c], disc[nr][nc])
            if pr == -1 and children > 1:
                found = True

        r0, c0 = land[0]
        dfs(r0, c0, -1, -1)
        if timer != len(land):
            return 0  # already more than one island
        if len(land) == 1:
            return 1
        return 1 if found else 2
