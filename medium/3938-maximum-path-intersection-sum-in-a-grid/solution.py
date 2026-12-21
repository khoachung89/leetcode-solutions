from typing import List


class Solution:
    def maxScore(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        NEG = float("-inf")

        def best_run(vals) -> int:
            # largest sum of a contiguous run of at least 2 cells
            best = NEG
            pre = vals[0]      # prefix sum up to the current cell
            min_pre = 0        # smallest prefix that still leaves a run of length >= 2
            prev_pre = 0
            for r in range(1, len(vals)):
                prev_pre, pre = pre, pre + vals[r]
                best = max(best, pre - min_pre)
                min_pre = min(min_pre, prev_pre)
            return best

        # the shared cells form one straight run: a horizontal run (both players walk it
        # left to right) or a vertical run (walked in opposite directions); any run of
        # 2+ cells is achievable, a single cell only away from the border
        ans = NEG
        for row in grid:
            ans = max(ans, best_run(row))
        for j in range(n):
            ans = max(ans, best_run([grid[i][j] for i in range(m)]))
        for i in range(1, m - 1):
            for j in range(1, n - 1):
                ans = max(ans, grid[i][j])
        return ans
