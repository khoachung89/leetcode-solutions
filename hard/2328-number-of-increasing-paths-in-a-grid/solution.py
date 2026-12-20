from typing import List


class Solution:
    def countPaths(self, grid: List[List[int]]) -> int:
        MOD = 10**9 + 7
        m, n = len(grid), len(grid[0])
        # paths[r][c]: strictly increasing paths that end at (r, c).
        paths = [[1] * n for _ in range(m)]
        cells = sorted((grid[r][c], r, c) for r in range(m) for c in range(n))
        for v, r, c in cells:  # smaller values are final before larger ones read them
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] < v:
                    paths[r][c] += paths[nr][nc]
            paths[r][c] %= MOD
        return sum(map(sum, paths)) % MOD
