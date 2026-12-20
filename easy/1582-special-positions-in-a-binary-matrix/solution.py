from typing import List


class Solution:
    def numSpecial(self, mat: List[List[int]]) -> int:
        row_ones = [sum(row) for row in mat]
        col_ones = [sum(col) for col in zip(*mat)]
        count = 0
        for i, row in enumerate(mat):
            for j, x in enumerate(row):
                if x == 1 and row_ones[i] == 1 and col_ones[j] == 1:
                    count += 1
        return count
