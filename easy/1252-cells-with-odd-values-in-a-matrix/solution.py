from typing import List


class Solution:
    def oddCells(self, m: int, n: int, indices: List[List[int]]) -> int:
        row_odd = [False] * m
        col_odd = [False] * n
        for r, c in indices:
            row_odd[r] = not row_odd[r]
            col_odd[c] = not col_odd[c]
        odd_rows = sum(row_odd)
        odd_cols = sum(col_odd)
        # A cell is odd when exactly one of its row and column was hit an odd number of times.
        return odd_rows * (n - odd_cols) + odd_cols * (m - odd_rows)
