from typing import List


class Solution:
    def constructProductMatrix(self, grid: List[List[int]]) -> List[List[int]]:
        MOD = 12345
        n, m = len(grid), len(grid[0])
        ans = [[0] * m for _ in range(n)]
        # first pass from the end: ans holds the product of everything after the cell
        suffix = 1
        for i in range(n - 1, -1, -1):
            for j in range(m - 1, -1, -1):
                ans[i][j] = suffix
                suffix = suffix * (grid[i][j] % MOD) % MOD
        # second pass from the start: multiply in the product of everything before it
        prefix = 1
        for i in range(n):
            for j in range(m):
                ans[i][j] = ans[i][j] * prefix % MOD
                prefix = prefix * (grid[i][j] % MOD) % MOD
        return ans
