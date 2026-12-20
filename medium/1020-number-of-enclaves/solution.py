from typing import List


class Solution:
    def numEnclaves(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        seen = [[False] * n for _ in range(m)]
        stack = []
        # Start from every land cell on the border: those can walk off the grid.
        for r in range(m):
            for c in range(n):
                if (r in (0, m - 1) or c in (0, n - 1)) and grid[r][c] == 1:
                    seen[r][c] = True
                    stack.append((r, c))
        while stack:
            r, c = stack.pop()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1 and not seen[nr][nc]:
                    seen[nr][nc] = True
                    stack.append((nr, nc))
        # Land that no border cell reached is trapped.
        return sum(grid[r][c] == 1 and not seen[r][c] for r in range(m) for c in range(n))
