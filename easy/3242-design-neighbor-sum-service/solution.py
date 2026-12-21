from typing import List


class NeighborSum:
    def __init__(self, grid: List[List[int]]):
        self.grid = grid
        self.n = len(grid)
        self.pos = {}  # value -> (row, col)
        for i, row in enumerate(grid):
            for j, v in enumerate(row):
                self.pos[v] = (i, j)

    def _sum(self, value: int, deltas) -> int:
        i, j = self.pos[value]
        total = 0
        for di, dj in deltas:
            r, c = i + di, j + dj
            if 0 <= r < self.n and 0 <= c < self.n:
                total += self.grid[r][c]
        return total

    def adjacentSum(self, value: int) -> int:
        return self._sum(value, ((-1, 0), (1, 0), (0, -1), (0, 1)))

    def diagonalSum(self, value: int) -> int:
        return self._sum(value, ((-1, -1), (-1, 1), (1, -1), (1, 1)))
