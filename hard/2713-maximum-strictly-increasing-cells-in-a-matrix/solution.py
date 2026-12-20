from collections import defaultdict
from typing import List


class Solution:
    def maxIncreasingCells(self, mat: List[List[int]]) -> int:
        m, n = len(mat), len(mat[0])
        groups = defaultdict(list)  # value -> cells holding it
        for r in range(m):
            for c in range(n):
                groups[mat[r][c]].append((r, c))
        row_best = [0] * m  # longest path ending in row r so far
        col_best = [0] * n
        answer = 0
        for value in sorted(groups):
            cells = groups[value]
            # compute the whole group first: equal values cannot extend each other
            lengths = [max(row_best[r], col_best[c]) + 1 for r, c in cells]
            for (r, c), length in zip(cells, lengths):
                row_best[r] = max(row_best[r], length)
                col_best[c] = max(col_best[c], length)
                answer = max(answer, length)
        return answer
