from collections import deque
from typing import List


class Solution:
    def colorGrid(self, n: int, m: int, sources: List[List[int]]) -> List[List[int]]:
        grid = [[0] * m for _ in range(n)]
        queue = deque()
        # Seeds in decreasing colour: inside every BFS level the cells then stay
        # ordered by decreasing colour, so the first colour to reach a cell is the largest.
        for r, c, color in sorted(sources, key=lambda s: -s[2]):
            grid[r][c] = color
            queue.append((r, c))
        while queue:
            r, c = queue.popleft()
            color = grid[r][c]
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < m and grid[nr][nc] == 0:
                    grid[nr][nc] = color
                    queue.append((nr, nc))
        return grid
