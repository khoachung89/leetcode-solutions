from collections import deque
from typing import List


class Solution:
    def minimumVisitedCells(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        # row_next[i][j]: smallest column >= j in row i not yet reached (n = none).
        # col_next[j][i]: smallest row >= i in column j not yet reached (m = none).
        row_next = [list(range(n + 1)) for _ in range(m)]
        col_next = [list(range(m + 1)) for _ in range(n)]

        def find(parent: List[int], x: int) -> int:
            root = x
            while parent[root] != root:
                root = parent[root]
            while parent[x] != root:  # path compression
                parent[x], x = root, parent[x]
            return root

        def reach(i: int, j: int) -> None:
            # Remove cell (i, j) from both its row and its column.
            row_next[i][j] = j + 1
            col_next[j][i] = i + 1

        dist = {(0, 0): 1}
        reach(0, 0)
        queue = deque([(0, 0)])
        while queue:
            i, j = queue.popleft()
            d = dist[(i, j)]
            if i == m - 1 and j == n - 1:
                return d
            g = grid[i][j]
            # Unreached cells to the right in row i.
            k = find(row_next[i], j + 1)
            while k <= min(j + g, n - 1):
                dist[(i, k)] = d + 1
                reach(i, k)
                queue.append((i, k))
                k = find(row_next[i], k + 1)
            # Unreached cells below in column j.
            k = find(col_next[j], i + 1)
            while k <= min(i + g, m - 1):
                dist[(k, j)] = d + 1
                reach(k, j)
                queue.append((k, j))
                k = find(col_next[j], k + 1)
        return -1
