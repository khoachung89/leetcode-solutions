from typing import List


class Solution:
    def hasValidPath(self, grid: List[List[str]]) -> bool:
        m, n = len(grid), len(grid[0])
        steps = m + n - 1
        if steps % 2 == 1 or grid[0][0] == ")" or grid[m - 1][n - 1] == "(":
            return False
        # reach[i][j][b] is True when some path from (0, 0) to (i, j)
        # never dips below zero and ends with open-minus-close balance b.
        limit = steps // 2 + 1  # a balance above half the path can never close
        reach = [[[False] * (limit + 1) for _ in range(n)] for _ in range(m)]
        reach[0][0][1] = True
        for i in range(m):
            for j in range(n):
                if i == 0 and j == 0:
                    continue
                delta = 1 if grid[i][j] == "(" else -1
                cell = reach[i][j]
                for b in range(limit + 1):
                    if (i > 0 and reach[i - 1][j][b]) or (j > 0 and reach[i][j - 1][b]):
                        nb = b + delta
                        if 0 <= nb <= limit:
                            cell[nb] = True
        return reach[m - 1][n - 1][0]
