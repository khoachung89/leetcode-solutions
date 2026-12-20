from typing import List


class Solution:
    def maxDistance(self, grid: List[List[int]]) -> int:
        n = len(grid)
        dist = [[-1] * n for _ in range(n)]
        # Multi-source BFS: every land cell starts at distance 0.
        queue = [(r, c) for r in range(n) for c in range(n) if grid[r][c] == 1]
        for r, c in queue:
            dist[r][c] = 0
        if not queue or len(queue) == n * n:
            return -1  # no land, or no water
        best = 0
        head = 0
        while head < len(queue):
            r, c = queue[head]
            head += 1
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and dist[nr][nc] == -1:
                    dist[nr][nc] = dist[r][c] + 1
                    best = dist[nr][nc]  # BFS reaches cells in non-decreasing distance
                    queue.append((nr, nc))
        return best
