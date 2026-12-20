from typing import List


class Solution:
    def projectionArea(self, grid: List[List[int]]) -> int:
        n = len(grid)
        top = sum(1 for row in grid for v in row if v > 0)  # every non-empty cell
        front = sum(max(row) for row in grid)  # tallest tower in each row
        side = sum(max(grid[i][j] for i in range(n)) for j in range(n))  # tallest in each column
        return top + front + side
