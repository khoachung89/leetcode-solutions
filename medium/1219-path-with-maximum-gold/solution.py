from typing import List


class Solution:
    def getMaximumGold(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def dfs(r: int, c: int) -> int:
            gold = grid[r][c]
            grid[r][c] = 0  # mark as visited on the current path
            best = 0
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] > 0:
                    best = max(best, dfs(nr, nc))
            grid[r][c] = gold  # undo: the cell is free again for other paths
            return gold + best

        best = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] > 0:
                    best = max(best, dfs(r, c))
        return best
