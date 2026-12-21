from typing import List


class Solution:
    def minCost(self, grid: List[List[int]]) -> int:
        LIMIT = 1024  # values are below 2^10, so every XOR along a path is too
        m, n = len(grid), len(grid[0])
        # reach[j][x]: some path to cell (current row, j) has XOR x
        reach = [[False] * LIMIT for _ in range(n)]
        for i in range(m):
            for j in range(n):
                v = grid[i][j]
                cur = [False] * LIMIT
                if i == 0 and j == 0:
                    cur[v] = True
                sources = []
                if i > 0:
                    sources.append(reach[j])  # the cell above (still stored at index j)
                if j > 0:
                    sources.append(reach[j - 1])  # the cell to the left, already updated
                for src in sources:
                    for x in range(LIMIT):
                        if src[x]:
                            cur[x ^ v] = True
                reach[j] = cur
        return reach[n - 1].index(True)
