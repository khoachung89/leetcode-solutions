from typing import List


class Solution:
    def isPossibleToCutPath(self, grid: List[List[int]]) -> bool:
        m, n = len(grid), len(grid[0])
        # fwd: reachable from (0, 0) moving right/down; bwd: can reach (m-1, n-1)
        fwd = [[False] * n for _ in range(m)]
        bwd = [[False] * n for _ in range(m)]
        for i in range(m):
            for j in range(n):
                if grid[i][j] == 1:
                    if i == 0 and j == 0:
                        fwd[i][j] = True
                    else:
                        fwd[i][j] = (i > 0 and fwd[i - 1][j]) or (j > 0 and fwd[i][j - 1])
        for i in range(m - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                if grid[i][j] == 1:
                    if i == m - 1 and j == n - 1:
                        bwd[i][j] = True
                    else:
                        bwd[i][j] = (i + 1 < m and bwd[i + 1][j]) or (j + 1 < n and bwd[i][j + 1])
        if not fwd[m - 1][n - 1]:
            return True
        # every path crosses each anti-diagonal i + j = d exactly once
        on_path = [0] * (m + n - 1)
        for i in range(m):
            for j in range(n):
                if fwd[i][j] and bwd[i][j]:
                    on_path[i + j] += 1
        return any(on_path[d] == 1 for d in range(1, m + n - 2))
