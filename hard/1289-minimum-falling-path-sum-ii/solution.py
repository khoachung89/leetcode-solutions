from typing import List


class Solution:
    def minFallingPathSum(self, grid: List[List[int]]) -> int:
        n = len(grid)
        # Best path sums ending at each column of the previous row are summarised by
        # the smallest value, its column, and the second smallest value.
        best1, best1_col, best2 = 0, -1, 0
        for row in grid:
            n1, n1_col, n2 = float("inf"), -1, float("inf")
            for c in range(n):
                # Coming from the same column as the previous minimum is not allowed.
                cur = row[c] + (best2 if c == best1_col else best1)
                if cur < n1:
                    n1, n1_col, n2 = cur, c, n1
                elif cur < n2:
                    n2 = cur
            best1, best1_col, best2 = n1, n1_col, n2
        return best1
