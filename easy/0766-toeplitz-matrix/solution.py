from typing import List


class Solution:
    def isToeplitzMatrix(self, matrix: List[List[int]]) -> bool:
        # Every diagonal is constant exactly when each cell equals its upper-left neighbour.
        return all(
            matrix[r][c] == matrix[r - 1][c - 1]
            for r in range(1, len(matrix))
            for c in range(1, len(matrix[0]))
        )
