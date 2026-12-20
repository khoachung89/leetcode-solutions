from typing import List


class Solution:
    def checkValid(self, matrix: List[List[int]]) -> bool:
        n = len(matrix)
        for i in range(n):
            row_seen = [False] * (n + 1)
            col_seen = [False] * (n + 1)
            for j in range(n):
                r, c = matrix[i][j], matrix[j][i]
                # Values are in 1..n, so n distinct values mean every value appears.
                if row_seen[r] or col_seen[c]:
                    return False
                row_seen[r] = col_seen[c] = True
        return True
