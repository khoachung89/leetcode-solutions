import heapq
from typing import List


class Solution:
    def minimumTime(self, grid: List[List[int]]) -> int:
        # Stuck at the start: no neighbour can be entered at time 1.
        if grid[0][1] > 1 and grid[1][0] > 1:
            return -1
        rows, cols = len(grid), len(grid[0])
        dist = [[float("inf")] * cols for _ in range(rows)]
        dist[0][0] = 0
        heap = [(0, 0, 0)]
        while heap:
            t, r, c = heapq.heappop(heap)
            if t > dist[r][c]:
                continue
            if r == rows - 1 and c == cols - 1:
                return t
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols:
                    nt = t + 1
                    if nt < grid[nr][nc]:
                        # bounce back and forth; arrival keeps the parity of t + 1
                        nt = grid[nr][nc] + ((grid[nr][nc] - nt) & 1)
                    if nt < dist[nr][nc]:
                        dist[nr][nc] = nt
                        heapq.heappush(heap, (nt, nr, nc))
        return -1
