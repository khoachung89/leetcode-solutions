from collections import deque
from typing import List


class Solution:
    def minStepsToTarget(self, grid: List[List[int]], target: List[int]) -> int:
        m, n = len(grid), len(grid[0])
        # bit -> (dr, dc): 1 up, 2 right, 4 down, 8 left
        moves = ((1, -1, 0), (2, 0, 1), (4, 1, 0), (8, 0, -1))
        dist = [[-1] * n for _ in range(m)]
        q = deque()
        for r in range(m):
            for c in range(n):
                g = grid[r][c]
                for bit, dr, dc in moves:
                    # An open side that points outside the grid is an entrance.
                    if g & bit and not (0 <= r + dr < m and 0 <= c + dc < n):
                        dist[r][c] = 1
                        q.append((r, c))
                        break
        while q:
            r, c = q.popleft()
            for bit, dr, dc in moves:
                nr, nc = r + dr, c + dc
                if grid[r][c] & bit and 0 <= nr < m and 0 <= nc < n and dist[nr][nc] == -1:
                    dist[nr][nc] = dist[r][c] + 1
                    q.append((nr, nc))
        return dist[target[0]][target[1]]
