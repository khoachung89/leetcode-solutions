from typing import List


class Solution:
    def rotateGrid(self, grid: List[List[int]], k: int) -> List[List[int]]:
        m, n = len(grid), len(grid[0])
        for layer in range(min(m, n) // 2):
            top, left, bottom, right = layer, layer, m - 1 - layer, n - 1 - layer
            # Walk the ring counter-clockwise starting at the top-left corner.
            cells = []
            for r in range(top, bottom):
                cells.append((r, left))
            for c in range(left, right):
                cells.append((bottom, c))
            for r in range(bottom, top, -1):
                cells.append((r, right))
            for c in range(right, left, -1):
                cells.append((top, c))
            values = [grid[r][c] for r, c in cells]
            size = len(cells)
            shift = k % size
            # Counter-clockwise rotation moves each value one step back along this walk.
            for i, (r, c) in enumerate(cells):
                grid[r][c] = values[(i - shift) % size]
        return grid
