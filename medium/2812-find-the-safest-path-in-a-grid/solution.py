from collections import deque
from typing import List


class Solution:
    def maximumSafenessFactor(self, grid: List[List[int]]) -> int:
        n = len(grid)
        if grid[0][0] or grid[n - 1][n - 1]:
            return 0
        # 1. Multi-source BFS: distance from every cell to the nearest thief.
        dist = [[-1] * n for _ in range(n)]
        q = deque()
        for r in range(n):
            for c in range(n):
                if grid[r][c]:
                    dist[r][c] = 0
                    q.append((r, c))
        dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
        while q:
            r, c = q.popleft()
            for dr, dc in dirs:
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and dist[nr][nc] < 0:
                    dist[nr][nc] = dist[r][c] + 1
                    q.append((nr, nc))
        # 2. Bucket cells by distance (BFS order is already sorted ascending).
        buckets = [[] for _ in range(2 * n)]
        for r in range(n):
            for c in range(n):
                buckets[dist[r][c]].append(r * n + c)
        # 3. Open cells from the safest down; stop once start and end are connected.
        parent = list(range(n * n))
        opened = [False] * (n * n)

        def find(a: int) -> int:
            while parent[a] != a:
                parent[a] = parent[parent[a]]
                a = parent[a]
            return a

        for d in range(2 * n - 1, -1, -1):
            for cell in buckets[d]:
                opened[cell] = True
                r, c = divmod(cell, n)
                for dr, dc in dirs:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < n and 0 <= nc < n and opened[nr * n + nc]:
                        parent[find(cell)] = find(nr * n + nc)
            if opened[0] and opened[n * n - 1] and find(0) == find(n * n - 1):
                return d
        return 0
