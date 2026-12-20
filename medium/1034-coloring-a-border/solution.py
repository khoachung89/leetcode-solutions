from typing import List


class Solution:
    def colorBorder(self, grid: List[List[int]], row: int, col: int, color: int) -> List[List[int]]:
        m, n = len(grid), len(grid[0])
        original = grid[row][col]
        seen = [[False] * n for _ in range(m)]
        seen[row][col] = True
        stack = [(row, col)]
        border = []
        while stack:
            r, c = stack.pop()
            on_border = False
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if not (0 <= nr < m and 0 <= nc < n) or grid[nr][nc] != original:
                    on_border = True  # edge of the grid or a cell of another color
                elif not seen[nr][nc]:
                    seen[nr][nc] = True
                    stack.append((nr, nc))
            if on_border:
                border.append((r, c))
        # Paint only after the search, so new colors do not confuse the neighbor checks.
        for r, c in border:
            grid[r][c] = color
        return grid
