from typing import List


class Solution:
    def specialGrid(self, N: int) -> List[List[int]]:
        size = 1 << N
        grid = [[0] * size for _ in range(size)]

        def fill(r: int, c: int, side: int, start: int) -> None:
            if side == 1:
                grid[r][c] = start
                return
            half = side // 2
            block = half * half
            fill(r, c + half, half, start)                 # top-right: smallest
            fill(r + half, c + half, half, start + block)  # bottom-right
            fill(r + half, c, half, start + 2 * block)     # bottom-left
            fill(r, c, half, start + 3 * block)            # top-left: largest

        fill(0, 0, size, 0)
        return grid
