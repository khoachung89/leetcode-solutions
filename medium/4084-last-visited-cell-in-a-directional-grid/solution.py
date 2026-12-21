from typing import List


class Solution:
    def lastVisitedCell(self, grid: List[List[str]]) -> List[int]:
        m, n = len(grid), len(grid[0])
        moves = {"L": (0, -1), "R": (0, 1), "U": (-1, 0), "D": (1, 0)}
        seen = [[False] * n for _ in range(m)]
        r = c = 0
        seen[0][0] = True
        while True:
            dr, dc = moves[grid[r][c]]
            nr, nc = r + dr, c + dc
            if not (0 <= nr < m and 0 <= nc < n) or seen[nr][nc]:
                return [r, c]
            seen[nr][nc] = True
            r, c = nr, nc
