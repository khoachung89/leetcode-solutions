from typing import List


class Solution:
    def shiftGrid(self, grid: List[List[int]], k: int) -> List[List[int]]:
        m, n = len(grid), len(grid[0])
        total = m * n
        k %= total  # every total shifts bring the grid back
        result = [[0] * n for _ in range(m)]
        for i in range(m):
            for j in range(n):
                dest = (i * n + j + k) % total  # position in the flattened grid
                result[dest // n][dest % n] = grid[i][j]
        return result
