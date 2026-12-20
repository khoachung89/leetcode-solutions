from typing import List


class Solution:
    def countSquares(self, matrix: List[List[int]]) -> int:
        n = len(matrix[0])
        # prev[j] / cur[j] = side of the largest all-ones square whose
        # bottom-right corner is at (row, j); it also counts the squares ending there.
        prev = [0] * n
        total = 0
        for row in matrix:
            cur = [0] * n
            for j, cell in enumerate(row):
                if cell:
                    if j == 0:
                        cur[j] = 1
                    else:
                        cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1])
                    total += cur[j]
            prev = cur
        return total
