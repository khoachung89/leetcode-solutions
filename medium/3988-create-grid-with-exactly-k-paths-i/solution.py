from typing import List


class Solution:
    def createGrid(self, m: int, n: int, k: int) -> List[str]:
        if min(m, n) == 1:
            # A single row or column has exactly one path.
            return ["." * n] * m if k == 1 else []
        if k <= n:
            return self._strip(m, n, k)
        if k <= m:
            # Build the strip along the columns and transpose it.
            t = self._strip(n, m, k)
            return ["".join(t[j][i] for j in range(n)) for i in range(m)]
        if m >= 3 and n >= 3:
            # Only 3 x 3 with k = 4 reaches here: open the middle "diamond".
            grid = [["."] * n for _ in range(m)]
            grid[0][n - 1] = "#"
            grid[m - 1][0] = "#"
            return ["".join(row) for row in grid]
        return []

    def _strip(self, m: int, n: int, k: int) -> List[str]:
        # Row 0 is open on columns 0..k-1, row 1 is fully open and the last column
        # leads down: the path is fixed except for the column where it steps down
        # from row 0 to row 1, which gives exactly k choices.
        grid = [["#"] * n for _ in range(m)]
        for j in range(k):
            grid[0][j] = "."
        for j in range(n):
            grid[1][j] = "."
        for i in range(1, m):
            grid[i][n - 1] = "."
        return ["".join(row) for row in grid]
