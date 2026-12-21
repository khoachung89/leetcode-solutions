from collections import defaultdict
from typing import List


class Solution:
    def countLocalMaximums(self, matrix: List[List[int]]) -> int:
        n, m = len(matrix), len(matrix[0])
        by_value = defaultdict(list)
        for r in range(n):
            for c in range(m):
                if matrix[r][c] > 0:
                    by_value[matrix[r][c]].append((r, c))
        count = 0
        for x, cells in by_value.items():
            # pre[r][c]: number of cells greater than x in rows < r and cols < c
            pre = [[0] * (m + 1) for _ in range(n + 1)]
            for r in range(n):
                row, prev, cur = matrix[r], pre[r], pre[r + 1]
                run = 0
                for c in range(m):
                    if row[c] > x:
                        run += 1
                    cur[c + 1] = prev[c + 1] + run

            def bigger(r1: int, r2: int, c1: int, c2: int) -> int:
                r1, c1 = max(r1, 0), max(c1, 0)
                r2, c2 = min(r2, n - 1), min(c2, m - 1)
                if r1 > r2 or c1 > c2:
                    return 0
                return pre[r2 + 1][c2 + 1] - pre[r1][c2 + 1] - pre[r2 + 1][c1] + pre[r1][c1]

            for r, c in cells:
                # the square of radius x without its four corners = two overlapping rectangles
                if bigger(r - x, r + x, c - x + 1, c + x - 1) == 0 and bigger(r - x + 1, r + x - 1, c - x, c + x) == 0:
                    count += 1
        return count
