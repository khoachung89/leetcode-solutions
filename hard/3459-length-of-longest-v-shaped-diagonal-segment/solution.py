from typing import List

# Diagonal directions in clockwise order: down-right, down-left, up-left, up-right.
DIRS = [(1, 1), (1, -1), (-1, -1), (-1, 1)]


class Solution:
    def lenOfVDiagonal(self, grid: List[List[int]]) -> int:
        n, m = len(grid), len(grid[0])

        def order(d):
            di, dj = DIRS[d]
            rows = range(n - 1, -1, -1) if di == 1 else range(n)
            cols = range(m - 1, -1, -1) if dj == 1 else range(m)
            return rows, cols

        # straight[d][i][j]: length of the 2,0,2,0... run that starts at (i, j)
        # (a 0 or 2 cell) and keeps going in direction d.
        straight = []
        for d in range(4):
            di, dj = DIRS[d]
            f = [[0] * m for _ in range(n)]
            rows, cols = order(d)
            for i in rows:
                for j in cols:
                    v = grid[i][j]
                    if v == 1:
                        continue
                    f[i][j] = 1
                    x, y = i + di, j + dj
                    if 0 <= x < n and 0 <= y < m and grid[x][y] == 2 - v:
                        f[i][j] += f[x][y]
            straight.append(f)

        # bent[d][i][j]: same, but one clockwise turn is still allowed.
        bent = []
        for d in range(4):
            di, dj = DIRS[d]
            t = (d + 1) % 4
            ti, tj = DIRS[t]
            f = [[0] * m for _ in range(n)]
            rows, cols = order(d)
            for i in rows:
                for j in cols:
                    v = grid[i][j]
                    if v == 1:
                        continue
                    best = 0
                    x, y = i + di, j + dj
                    if 0 <= x < n and 0 <= y < m and grid[x][y] == 2 - v:
                        best = f[x][y]
                    x, y = i + ti, j + tj
                    if 0 <= x < n and 0 <= y < m and grid[x][y] == 2 - v:
                        best = max(best, straight[t][x][y])
                    f[i][j] = 1 + best
            bent.append(f)

        ans = 0
        for i in range(n):
            for j in range(m):
                if grid[i][j] != 1:
                    continue
                ans = max(ans, 1)
                for d in range(4):
                    di, dj = DIRS[d]
                    x, y = i + di, j + dj
                    if 0 <= x < n and 0 <= y < m and grid[x][y] == 2:
                        ans = max(ans, 1 + bent[d][x][y])
        return ans
