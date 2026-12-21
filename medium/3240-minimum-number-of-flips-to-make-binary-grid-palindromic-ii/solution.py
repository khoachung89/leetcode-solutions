from typing import List


class Solution:
    def minFlips(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        flips = 0
        # Groups of four mirror cells: make them all 0 or all 1 (always a multiple of 4 ones).
        for i in range(m // 2):
            for j in range(n // 2):
                ones = (grid[i][j] + grid[i][n - 1 - j]
                        + grid[m - 1 - i][j] + grid[m - 1 - i][n - 1 - j])
                flips += min(ones, 4 - ones)
        # The centre cell (both sizes odd) stands alone, so it must be 0.
        if m % 2 == 1 and n % 2 == 1:
            flips += grid[m // 2][n // 2]
        # Pairs on the middle row / middle column.
        diff = 0       # pairs whose two cells differ
        ones_same = 0  # ones in pairs that already match as 1-1
        if m % 2 == 1:
            row = grid[m // 2]
            for j in range(n // 2):
                a, b = row[j], row[n - 1 - j]
                if a != b:
                    diff += 1
                elif a == 1:
                    ones_same += 2
        if n % 2 == 1:
            c = n // 2
            for i in range(m // 2):
                a, b = grid[i][c], grid[m - 1 - i][c]
                if a != b:
                    diff += 1
                elif a == 1:
                    ones_same += 2
        if diff > 0:
            flips += diff  # one flip each; one of them can be turned into 1-1 to fix the count
        elif ones_same % 4 == 2:
            flips += 2     # break one 1-1 pair into 0-0
        return flips
