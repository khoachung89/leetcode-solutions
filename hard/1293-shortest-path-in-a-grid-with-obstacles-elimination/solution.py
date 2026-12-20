from collections import deque
from typing import List


class Solution:
    def shortestPath(self, grid: List[List[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        # With enough eliminations the plain Manhattan path is always possible.
        if k >= m + n - 2:
            return m + n - 2
        # best[r][c] = most eliminations left with which (r, c) has been reached so far.
        best = [[-1] * n for _ in range(m)]
        best[0][0] = k
        queue = deque([(0, 0, k)])
        steps = 0
        while queue:
            for _ in range(len(queue)):
                r, c, left = queue.popleft()
                if r == m - 1 and c == n - 1:
                    return steps
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= nr < m and 0 <= nc < n:
                        nleft = left - grid[nr][nc]
                        # Arriving later with no more eliminations left than before is useless.
                        if nleft > best[nr][nc]:
                            best[nr][nc] = nleft
                            queue.append((nr, nc, nleft))
            steps += 1
        return -1
