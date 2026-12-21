from typing import List


class Solution:
    def numberOfSubmatrices(self, grid: List[List[str]]) -> int:
        cols = len(grid[0])
        # colBal[j] / colX[j]: (#X - #Y) and #X in column j over the rows seen so far
        col_bal = [0] * cols
        col_x = [0] * cols
        count = 0
        for row in grid:
            bal = xs = 0  # running totals of the rectangle (0, 0) .. (current row, j)
            for j, ch in enumerate(row):
                if ch == "X":
                    col_bal[j] += 1
                    col_x[j] += 1
                elif ch == "Y":
                    col_bal[j] -= 1
                bal += col_bal[j]
                xs += col_x[j]
                if bal == 0 and xs > 0:
                    count += 1
        return count
