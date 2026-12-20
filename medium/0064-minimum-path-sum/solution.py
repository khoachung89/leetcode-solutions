from typing import List


class Solution:
    def minPathSum(self, grid: List[List[int]]) -> int:
        cols = len(grid[0])
        # best[j] = cheapest cost to reach column j of the current row.
        best = [0] * cols
        for i, row in enumerate(grid):
            for j in range(cols):
                if i == 0 and j == 0:
                    best[j] = row[j]
                elif i == 0:
                    best[j] = best[j - 1] + row[j]  # first row: only from the left
                elif j == 0:
                    best[j] = best[j] + row[j]  # first column: only from above
                else:
                    best[j] = min(best[j], best[j - 1]) + row[j]
        return best[-1]
