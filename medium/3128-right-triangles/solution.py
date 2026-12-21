from typing import List


class Solution:
    def numberOfRightTriangles(self, grid: List[List[int]]) -> int:
        row_ones = [sum(row) for row in grid]
        col_ones = [sum(col) for col in zip(*grid)]
        total = 0
        for i, row in enumerate(grid):
            for j, cell in enumerate(row):
                if cell:
                    # this cell is the right-angle corner: pick one other 1 in its row and one in its column
                    total += (row_ones[i] - 1) * (col_ones[j] - 1)
        return total
