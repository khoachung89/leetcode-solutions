from typing import List


class Solution:
    def largestSubmatrix(self, matrix: List[List[int]]) -> int:
        cols = len(matrix[0])
        heights = [0] * cols  # consecutive 1s ending at the current row, per column
        best = 0
        for row in matrix:
            for c in range(cols):
                heights[c] = heights[c] + 1 if row[c] == 1 else 0
            ordered = sorted(heights, reverse=True)
            for k, h in enumerate(ordered):
                if h == 0:
                    break
                # the k + 1 tallest columns all reach at least height h
                best = max(best, h * (k + 1))
        return best
