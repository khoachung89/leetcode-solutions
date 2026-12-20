from typing import List


class Solution:
    def largestMagicSquare(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        # row[i][j] = sum of grid[i][0..j-1]; col[i][j] = sum of grid[0..i-1][j]
        row = [[0] * (n + 1) for _ in range(m)]
        col = [[0] * n for _ in range(m + 1)]
        for i in range(m):
            for j in range(n):
                row[i][j + 1] = row[i][j] + grid[i][j]
                col[i + 1][j] = col[i][j] + grid[i][j]

        def is_magic(r: int, c: int, k: int) -> bool:
            target = row[r][c + k] - row[r][c]
            for i in range(r + 1, r + k):
                if row[i][c + k] - row[i][c] != target:
                    return False
            for j in range(c, c + k):
                if col[r + k][j] - col[r][j] != target:
                    return False
            d1 = d2 = 0
            for t in range(k):
                d1 += grid[r + t][c + t]
                d2 += grid[r + t][c + k - 1 - t]
            return d1 == target and d2 == target

        for k in range(min(m, n), 1, -1):  # try the largest sizes first
            for r in range(m - k + 1):
                for c in range(n - k + 1):
                    if is_magic(r, c, k):
                        return k
        return 1  # every single cell is a magic square
