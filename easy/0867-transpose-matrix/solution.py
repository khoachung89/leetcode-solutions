from typing import List


class Solution:
    def transpose(self, matrix: List[List[int]]) -> List[List[int]]:
        m, n = len(matrix), len(matrix[0])
        # Row j of the result is column j of the input.
        return [[matrix[i][j] for i in range(m)] for j in range(n)]
