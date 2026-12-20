from typing import List

# Directions: 0 left, 1 right, 2 up, 3 down. The opposite of d is d ^ 1.
DR = [0, 0, -1, 1]
DC = [-1, 1, 0, 0]
# OPEN[t] lists the sides a street of type t (1..6) connects.
OPEN = [[], [0, 1], [2, 3], [0, 3], [1, 3], [0, 2], [1, 2]]


class Solution:
    def hasValidPath(self, grid: List[List[int]]) -> bool:
        m, n = len(grid), len(grid[0])
        seen = [[False] * n for _ in range(m)]
        seen[0][0] = True
        stack = [(0, 0)]
        while stack:
            r, c = stack.pop()
            if r == m - 1 and c == n - 1:
                return True
            for d in OPEN[grid[r][c]]:
                nr, nc = r + DR[d], c + DC[d]
                if not (0 <= nr < m and 0 <= nc < n) or seen[nr][nc]:
                    continue
                if (d ^ 1) not in OPEN[grid[nr][nc]]:
                    continue  # the neighbour does not open back towards us
                seen[nr][nc] = True
                stack.append((nr, nc))
        return False
