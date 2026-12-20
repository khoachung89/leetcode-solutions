from typing import List


class Solution:
    def uniquePathsIII(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        todo = 0  # cells the path must step on: empty cells plus the end
        sr = sc = 0
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] != -1:
                    todo += 1
                if grid[r][c] == 1:
                    sr, sc = r, c

        def dfs(r: int, c: int, left: int) -> int:
            # left = cells still to visit, counting (r, c) itself.
            if grid[r][c] == 2:
                return 1 if left == 1 else 0
            saved = grid[r][c]
            grid[r][c] = -1  # mark visited
            count = 0
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != -1:
                    count += dfs(nr, nc, left - 1)
            grid[r][c] = saved  # undo
            return count

        return dfs(sr, sc, todo)
