from typing import List


class Solution:
    def generateMatrix(self, n: int) -> List[List[int]]:
        matrix = [[0] * n for _ in range(n)]
        top, bottom, left, right = 0, n - 1, 0, n - 1
        value = 1
        while top <= bottom:
            for c in range(left, right + 1):  # top row, left to right
                matrix[top][c] = value
                value += 1
            for r in range(top + 1, bottom + 1):  # right column, downwards
                matrix[r][right] = value
                value += 1
            if top < bottom:  # the centre of an odd n is a single cell
                for c in range(right - 1, left - 1, -1):  # bottom row, right to left
                    matrix[bottom][c] = value
                    value += 1
                for r in range(bottom - 1, top, -1):  # left column, upwards
                    matrix[r][left] = value
                    value += 1
            top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
        return matrix
