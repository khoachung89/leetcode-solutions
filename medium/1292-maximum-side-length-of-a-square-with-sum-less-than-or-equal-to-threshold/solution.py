from typing import List


class Solution:
    def maxSideLength(self, mat: List[List[int]], threshold: int) -> int:
        m, n = len(mat), len(mat[0])
        # pre[i][j] = sum of mat[0..i-1][0..j-1]
        pre = [[0] * (n + 1) for _ in range(m + 1)]
        best = 0
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                pre[i][j] = mat[i - 1][j - 1] + pre[i - 1][j] + pre[i][j - 1] - pre[i - 1][j - 1]
                # Only try to beat the current best by one: the answer grows by at most
                # one per cell, and a square of side best + 1 is all we still need.
                k = best + 1
                if i >= k and j >= k:
                    s = pre[i][j] - pre[i - k][j] - pre[i][j - k] + pre[i - k][j - k]
                    if s <= threshold:
                        best = k
        return best
