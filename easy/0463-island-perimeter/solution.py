from typing import List


class Solution:
    def islandPerimeter(self, grid: List[List[int]]) -> int:
        perimeter = 0
        for r, row in enumerate(grid):
            for c, cell in enumerate(row):
                if cell == 1:
                    perimeter += 4
                    # A shared edge with the cell above or to the left hides one side of each cell.
                    if r > 0 and grid[r - 1][c] == 1:
                        perimeter -= 2
                    if c > 0 and row[c - 1] == 1:
                        perimeter -= 2
        return perimeter
