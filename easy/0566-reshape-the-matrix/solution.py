from typing import List


class Solution:
    def matrixReshape(self, mat: List[List[int]], r: int, c: int) -> List[List[int]]:
        m, n = len(mat), len(mat[0])
        if m * n != r * c:
            return mat  # impossible: return the original matrix
        result = [[0] * c for _ in range(r)]
        # Element number k in row-major order sits at (k // n, k % n) before and (k // c, k % c) after.
        for k in range(m * n):
            result[k // c][k % c] = mat[k // n][k % n]
        return result
