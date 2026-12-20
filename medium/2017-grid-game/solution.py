from typing import List


class Solution:
    def gridGame(self, grid: List[List[int]]) -> int:
        top_left = sum(grid[0])  # top row cells to the right of the turn column
        bottom_left = 0           # bottom row cells to the left of the turn column
        best = float("inf")
        for c in range(len(grid[0])):
            top_left -= grid[0][c]
            # the second robot takes the better of the two leftover strips
            best = min(best, max(top_left, bottom_left))
            bottom_left += grid[1][c]
        return best
