from typing import List


class Solution:
    def maxTrailingZeros(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def factors(x: int):
            t = f = 0
            while x % 2 == 0:
                x //= 2
                t += 1
            while x % 5 == 0:
                x //= 5
                f += 1
            return t, f

        two = [[0] * n for _ in range(m)]
        five = [[0] * n for _ in range(m)]
        for i in range(m):
            for j in range(n):
                two[i][j], five[i][j] = factors(grid[i][j])

        # row[i][j + 1] = sum of row i over columns 0..j; col[i + 1][j] = sum of column j over rows 0..i
        row2 = [[0] * (n + 1) for _ in range(m)]
        row5 = [[0] * (n + 1) for _ in range(m)]
        col2 = [[0] * n for _ in range(m + 1)]
        col5 = [[0] * n for _ in range(m + 1)]
        for i in range(m):
            for j in range(n):
                row2[i][j + 1] = row2[i][j] + two[i][j]
                row5[i][j + 1] = row5[i][j] + five[i][j]
                col2[i + 1][j] = col2[i][j] + two[i][j]
                col5[i + 1][j] = col5[i][j] + five[i][j]

        best = 0
        for i in range(m):
            for j in range(n):
                # arms that include the corner cell (i, j)
                l2, l5 = row2[i][j + 1], row5[i][j + 1]
                r2, r5 = row2[i][n] - row2[i][j], row5[i][n] - row5[i][j]
                # vertical arms that exclude the corner cell
                u2, u5 = col2[i][j], col5[i][j]
                d2, d5 = col2[m][j] - col2[i + 1][j], col5[m][j] - col5[i + 1][j]
                for h2, h5 in ((l2, l5), (r2, r5)):
                    for v2, v5 in ((u2, u5), (d2, d5)):
                        best = max(best, min(h2 + v2, h5 + v5))
        return best
