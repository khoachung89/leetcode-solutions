from typing import List


class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        # Start at the top-right corner: left is smaller, down is larger.
        if not matrix or not matrix[0]:
            return False
        row, col = 0, len(matrix[0]) - 1
        while row < len(matrix) and col >= 0:
            v = matrix[row][col]
            if v == target:
                return True
            if v > target:
                col -= 1  # whole column below is even larger: discard it
            else:
                row += 1  # whole row to the left is even smaller: discard it
        return False
