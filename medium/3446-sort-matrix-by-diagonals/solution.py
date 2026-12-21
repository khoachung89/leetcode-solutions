from typing import List


class Solution:
    def sortMatrix(self, grid: List[List[int]]) -> List[List[int]]:
        n = len(grid)
        for d in range(-(n - 1), n):  # d = col - row identifies a diagonal
            r, c = (0, d) if d >= 0 else (-d, 0)
            cells = []
            i, j = r, c
            while i < n and j < n:
                cells.append(grid[i][j])
                i += 1
                j += 1
            # bottom-left half (and the main diagonal) descending, top-right half ascending
            cells.sort(reverse=d <= 0)
            i, j = r, c
            for v in cells:
                grid[i][j] = v
                i += 1
                j += 1
        return grid
