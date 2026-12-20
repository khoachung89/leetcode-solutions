from typing import List


class Solution:
    def findDiagonalOrder(self, mat: List[List[int]]) -> List[int]:
        m, n = len(mat), len(mat[0])
        result = []
        for d in range(m + n - 1):  # cells on diagonal d have r + c == d
            if d % 2 == 0:  # even diagonals go up: row decreasing
                r = min(d, m - 1)
                while r >= 0 and d - r < n:
                    result.append(mat[r][d - r])
                    r -= 1
            else:  # odd diagonals go down: row increasing
                c = min(d, n - 1)
                while c >= 0 and d - c < m:
                    result.append(mat[d - c][c])
                    c -= 1
        return result
