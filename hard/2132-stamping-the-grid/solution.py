from typing import List


class Solution:
    def possibleToStamp(self, grid: List[List[int]], stampHeight: int, stampWidth: int) -> bool:
        m, n = len(grid), len(grid[0])
        # pre[i][j] = number of occupied cells in grid[0..i-1][0..j-1]
        pre = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m):
            for j in range(n):
                pre[i + 1][j + 1] = pre[i][j + 1] + pre[i + 1][j] - pre[i][j] + grid[i][j]

        # Place a stamp at every top-left corner whose rectangle is fully empty,
        # recording it in a 2D difference array.
        diff = [[0] * (n + 2) for _ in range(m + 2)]
        for i in range(m - stampHeight + 1):
            for j in range(n - stampWidth + 1):
                r2, c2 = i + stampHeight, j + stampWidth
                if pre[r2][c2] - pre[i][c2] - pre[r2][j] + pre[i][j] == 0:
                    diff[i + 1][j + 1] += 1
                    diff[i + 1][c2 + 1] -= 1
                    diff[r2 + 1][j + 1] -= 1
                    diff[r2 + 1][c2 + 1] += 1

        # Prefix-sum the difference array to get how many stamps cover each cell.
        cover = [[0] * (n + 2) for _ in range(m + 2)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                cover[i][j] = cover[i - 1][j] + cover[i][j - 1] - cover[i - 1][j - 1] + diff[i][j]
                if grid[i - 1][j - 1] == 0 and cover[i][j] == 0:
                    return False
        return True
