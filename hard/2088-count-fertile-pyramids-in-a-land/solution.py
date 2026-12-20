from typing import List


class Solution:
    def countPyramids(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def count(rows: List[List[int]]) -> int:
            # h[j]: height of the tallest pyramid whose apex is at (row, j),
            # growing towards the rows processed before it.
            total = 0
            below = [0] * n
            for row in rows:
                cur = [0] * n
                for j in range(n):
                    if row[j] == 0:
                        continue
                    if j == 0 or j == n - 1:
                        cur[j] = 1
                    else:
                        cur[j] = 1 + min(below[j - 1], below[j], below[j + 1])
                    total += cur[j] - 1  # heights 2..h are all valid pyramids
                below = cur
            return total

        return count(grid[::-1]) + count(grid)
