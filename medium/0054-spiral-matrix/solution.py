from typing import List


class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        result = []
        top, bottom = 0, len(matrix) - 1
        left, right = 0, len(matrix[0]) - 1
        while top <= bottom and left <= right:
            for c in range(left, right + 1):  # top row, left to right
                result.append(matrix[top][c])
            for r in range(top + 1, bottom + 1):  # right column, downwards
                result.append(matrix[r][right])
            if top < bottom and left < right:  # a ring that is more than one line thick
                for c in range(right - 1, left - 1, -1):  # bottom row, right to left
                    result.append(matrix[bottom][c])
                for r in range(bottom - 1, top, -1):  # left column, upwards
                    result.append(matrix[r][left])
            top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
        return result
