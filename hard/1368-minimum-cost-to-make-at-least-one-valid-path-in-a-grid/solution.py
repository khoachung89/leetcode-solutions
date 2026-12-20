from collections import deque
from typing import List


class Solution:
    def minCost(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        # Sign k (1..4) points along DIRS[k - 1]: right, left, down, up.
        DIRS = [(0, 1), (0, -1), (1, 0), (-1, 0)]
        INF = float("inf")
        dist = [[INF] * n for _ in range(m)]
        dist[0][0] = 0
        dq = deque([(0, 0)])
        # 0-1 BFS: following the sign costs 0 (push front), changing it costs 1 (push back).
        while dq:
            r, c = dq.popleft()
            d = dist[r][c]
            if r == m - 1 and c == n - 1:
                return d
            for k, (dr, dc) in enumerate(DIRS):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n:
                    w = 0 if grid[r][c] == k + 1 else 1
                    if d + w < dist[nr][nc]:
                        dist[nr][nc] = d + w
                        if w == 0:
                            dq.appendleft((nr, nc))
                        else:
                            dq.append((nr, nc))
        return dist[m - 1][n - 1]
