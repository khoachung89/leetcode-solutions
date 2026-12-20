from typing import List


class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        result = []
        cols = [0] * n  # cols[r] = column of the queen in row r
        used_col, used_diag, used_anti = set(), set(), set()

        def place(row: int) -> None:
            if row == n:
                result.append(["." * c + "Q" + "." * (n - c - 1) for c in cols])
                return
            for c in range(n):
                # Cells on one diagonal share row - col; on one anti-diagonal, row + col.
                if c in used_col or row - c in used_diag or row + c in used_anti:
                    continue
                cols[row] = c
                used_col.add(c)
                used_diag.add(row - c)
                used_anti.add(row + c)
                place(row + 1)
                used_col.remove(c)
                used_diag.remove(row - c)
                used_anti.remove(row + c)

        place(0)
        return result
