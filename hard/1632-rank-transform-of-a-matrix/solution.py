from collections import defaultdict
from typing import List


class Solution:
    def matrixRankTransform(self, matrix: List[List[int]]) -> List[List[int]]:
        m, n = len(matrix), len(matrix[0])
        by_value = defaultdict(list)
        for r in range(m):
            for c in range(n):
                by_value[matrix[r][c]].append((r, c))

        row_max = [0] * m  # largest rank already placed in each row
        col_max = [0] * n  # largest rank already placed in each column
        answer = [[0] * n for _ in range(m)]

        for value in sorted(by_value):
            cells = by_value[value]
            # Union-find over row nodes 0..m-1 and column nodes m..m+n-1, for this value only.
            parent = {}

            def find(x):
                parent.setdefault(x, x)
                while parent[x] != x:
                    parent[x] = parent[parent[x]]
                    x = parent[x]
                return x

            for r, c in cells:
                a, b = find(r), find(m + c)
                if a != b:
                    parent[a] = b

            # Each group of linked cells shares one rank: 1 + the largest rank seen in any of its rows/columns.
            group_rank = defaultdict(int)
            for r, c in cells:
                root = find(r)
                group_rank[root] = max(group_rank[root], row_max[r], col_max[c])
            for r, c in cells:
                rank = group_rank[find(r)] + 1
                answer[r][c] = rank
            for r, c in cells:
                row_max[r] = col_max[c] = answer[r][c]
        return answer
