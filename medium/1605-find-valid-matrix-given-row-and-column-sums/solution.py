from typing import List


class Solution:
    def restoreMatrix(self, rowSum: List[int], colSum: List[int]) -> List[List[int]]:
        rows, cols = len(rowSum), len(colSum)
        r, c = rowSum[:], colSum[:]  # remaining sums; copies keep the inputs untouched
        mat = [[0] * cols for _ in range(rows)]
        i = j = 0
        while i < rows and j < cols:
            v = min(r[i], c[j])  # the most this cell can hold
            mat[i][j] = v
            r[i] -= v
            c[j] -= v
            if r[i] == 0:  # row i is satisfied: the rest of it stays 0
                i += 1
            else:  # otherwise column j is satisfied
                j += 1
        return mat
