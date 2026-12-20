from typing import List


class Solution:
    def checkXMatrix(self, grid: List[List[int]]) -> bool:
        n = len(grid)
        for i in range(n):
            for j in range(n):
                on_diagonal = i == j or i + j == n - 1
                # diagonal cells must be non-zero, every other cell zero
                if on_diagonal == (grid[i][j] == 0):
                    return False
        return True
