from typing import List


class Solution:
    def diagonalSort(self, mat: List[List[int]]) -> List[List[int]]:
        m, n = len(mat), len(mat[0])
        # Every diagonal starts on the top row or the left column.
        starts = [(0, c) for c in range(n)] + [(r, 0) for r in range(1, m)]
        for r0, c0 in starts:
            length = min(m - r0, n - c0)
            values = sorted(mat[r0 + k][c0 + k] for k in range(length))
            for k in range(length):
                mat[r0 + k][c0 + k] = values[k]
        return mat
