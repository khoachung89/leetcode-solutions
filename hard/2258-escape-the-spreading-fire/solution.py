from collections import deque
from typing import List

INF = 10**9


class Solution:
    def maximumMinutes(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def bfs(sources):
            # Earliest minute each grass cell is reached; walls are never entered.
            dist = [[INF] * n for _ in range(m)]
            q = deque()
            for r, c in sources:
                dist[r][c] = 0
                q.append((r, c))
            while q:
                r, c = q.popleft()
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 0 and dist[nr][nc] == INF:
                        dist[nr][nc] = dist[r][c] + 1
                        q.append((nr, nc))
            return dist

        fire = bfs([(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1])
        me = bfs([(0, 0)])
        er, ec = m - 1, n - 1
        if me[er][ec] == INF:
            return -1
        if fire[er][ec] == INF:
            return INF
        slack = fire[er][ec] - me[er][ec]
        if slack < 0:
            return -1
        # Arriving together with the fire is allowed only on the safehouse itself.
        # If the shortest walk can come in through a neighbour the fire reaches strictly
        # later than "slack" would allow, the full slack is usable; otherwise one less.
        for r, c in ((er - 1, ec), (er, ec - 1)):
            if me[r][c] != INF and fire[r][c] - me[r][c] > slack:
                return slack
        return slack - 1
