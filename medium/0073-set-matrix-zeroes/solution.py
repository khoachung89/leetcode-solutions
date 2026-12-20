from typing import List


class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        """Zero every row and column that holds a 0, in place, with O(1) extra space."""
        m, n = len(matrix), len(matrix[0])
        # Row 0 and column 0 become the markers, so first remember whether they need zeroing.
        first_row_zero = any(matrix[0][j] == 0 for j in range(n))
        first_col_zero = any(matrix[i][0] == 0 for i in range(m))

        # Mark: a 0 at (i, j) flags row i in column 0 and column j in row 0.
        for i in range(1, m):
            for j in range(1, n):
                if matrix[i][j] == 0:
                    matrix[i][0] = 0
                    matrix[0][j] = 0

        # Apply the marks to the inner cells.
        for i in range(1, m):
            for j in range(1, n):
                if matrix[i][0] == 0 or matrix[0][j] == 0:
                    matrix[i][j] = 0

        # Finally the marker row and column themselves.
        if first_row_zero:
            for j in range(n):
                matrix[0][j] = 0
        if first_col_zero:
            for i in range(m):
                matrix[i][0] = 0
