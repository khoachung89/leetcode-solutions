from typing import List


class Solution:
    def kthLargestValue(self, matrix: List[List[int]], k: int) -> int:
        m, n = len(matrix), len(matrix[0])
        # pre[i+1][j+1] = XOR of the rectangle from (0, 0) to (i, j)
        pre = [[0] * (n + 1) for _ in range(m + 1)]
        values = []
        for i in range(m):
            for j in range(n):
                pre[i + 1][j + 1] = pre[i][j + 1] ^ pre[i + 1][j] ^ pre[i][j] ^ matrix[i][j]
                values.append(pre[i + 1][j + 1])
        values.sort(reverse=True)
        return values[k - 1]
