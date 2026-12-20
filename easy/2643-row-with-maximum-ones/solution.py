from typing import List


class Solution:
    def rowAndMaximumOnes(self, mat: List[List[int]]) -> List[int]:
        best_row, best_count = 0, -1
        for i, row in enumerate(mat):
            ones = sum(row)
            if ones > best_count:  # strictly greater keeps the smallest index on ties
                best_row, best_count = i, ones
        return [best_row, best_count]
