from typing import List


class Solution:
    def countNegatives(self, grid: List[List[int]]) -> int:
        # Staircase walk from the bottom-left corner: every row and column is
        # non-increasing, so the negatives of a row form a suffix whose start
        # only moves left as we go up.
        m, n = len(grid), len(grid[0])
        r, c, count = m - 1, 0, 0
        while r >= 0 and c < n:
            if grid[r][c] < 0:
                count += n - c  # grid[r][c..n-1] are all negative
                r -= 1
            else:
                c += 1
        return count
