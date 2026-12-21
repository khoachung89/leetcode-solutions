from typing import List


class Solution:
    def reverseSubmatrix(self, grid: List[List[int]], x: int, y: int, k: int) -> List[List[int]]:
        top, bottom = x, x + k - 1
        while top < bottom:
            for c in range(y, y + k):
                grid[top][c], grid[bottom][c] = grid[bottom][c], grid[top][c]
            top += 1
            bottom -= 1
        return grid
