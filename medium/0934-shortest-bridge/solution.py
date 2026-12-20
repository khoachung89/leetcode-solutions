from collections import deque
from typing import List


class Solution:
    def shortestBridge(self, grid: List[List[int]]) -> int:
        n = len(grid)
        seen = [[False] * n for _ in range(n)]
        dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))

        # 1. Find any land cell and mark its whole island (iterative DFS).
        start = next((r, c) for r in range(n) for c in range(n) if grid[r][c] == 1)
        queue = deque()
        stack = [start]
        seen[start[0]][start[1]] = True
        while stack:
            r, c = stack.pop()
            queue.append((r, c))  # every cell of the first island is a BFS source
            for dr, dc in dirs:
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and not seen[nr][nc] and grid[nr][nc] == 1:
                    seen[nr][nc] = True
                    stack.append((nr, nc))

        # 2. Multi-source BFS outwards, one layer of water per step.
        steps = 0
        while queue:
            for _ in range(len(queue)):
                r, c = queue.popleft()
                for dr, dc in dirs:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < n and 0 <= nc < n and not seen[nr][nc]:
                        if grid[nr][nc] == 1:
                            return steps  # reached the second island
                        seen[nr][nc] = True
                        queue.append((nr, nc))
            steps += 1
        return -1
