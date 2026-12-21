from typing import List


class Solution:
    def minimumOperationsToWriteY(self, grid: List[List[int]]) -> int:
        n = len(grid)
        mid = n // 2
        in_y = [0, 0, 0]
        out_y = [0, 0, 0]
        for r in range(n):
            for c in range(n):
                on_y = (r <= mid and (c == r or c == n - 1 - r)) or (r >= mid and c == mid)
                if on_y:
                    in_y[grid[r][c]] += 1
                else:
                    out_y[grid[r][c]] += 1
        y_cells, other_cells = sum(in_y), sum(out_y)
        best = n * n
        for a in range(3):
            for b in range(3):
                if a != b:
                    best = min(best, y_cells - in_y[a] + other_cells - out_y[b])
        return best
