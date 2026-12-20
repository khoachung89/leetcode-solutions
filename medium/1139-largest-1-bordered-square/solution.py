from typing import List


class Solution:
    def largest1BorderedSquare(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        # left[i][j]: run of 1s ending at (i, j) going left; up[i][j]: going up.
        left = [[0] * (n + 1) for _ in range(m + 1)]
        up = [[0] * (n + 1) for _ in range(m + 1)]
        best = 0
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if grid[i - 1][j - 1] == 0:
                    continue
                left[i][j] = left[i][j - 1] + 1
                up[i][j] = up[i - 1][j] + 1
                # (i, j) is the bottom-right corner; try sizes larger than best.
                k = min(left[i][j], up[i][j])
                while k > best:
                    if up[i][j - k + 1] >= k and left[i - k + 1][j] >= k:
                        best = k
                        break
                    k -= 1
        return best * best
