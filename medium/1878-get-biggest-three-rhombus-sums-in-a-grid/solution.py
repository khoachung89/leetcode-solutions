from typing import List


class Solution:
    def getBiggestThree(self, grid: List[List[int]]) -> List[int]:
        m, n = len(grid), len(grid[0])
        top: List[int] = []  # up to three distinct sums, largest first

        def add(v: int) -> None:
            if v in top:
                return
            top.append(v)
            top.sort(reverse=True)
            if len(top) > 3:
                top.pop()

        for r in range(m):
            for c in range(n):
                add(grid[r][c])  # a rhombus of size 0 is one cell
                k = 1
                # top corner (r, c); left/right corners on row r + k; bottom on row r + 2k
                while r + 2 * k < m and c - k >= 0 and c + k < n:
                    total = 0
                    for t in range(k):
                        total += grid[r + t][c + t]  # top -> right
                        total += grid[r + k + t][c + k - t]  # right -> bottom
                        total += grid[r + 2 * k - t][c - t]  # bottom -> left
                        total += grid[r + k - t][c - k + t]  # left -> top
                    add(total)
                    k += 1
        return top
