import heapq
from typing import List


class Solution:
    def minimumEffortPath(self, heights: List[List[int]]) -> int:
        rows, cols = len(heights), len(heights[0])
        INF = float("inf")
        best = [[INF] * cols for _ in range(rows)]  # smallest max-step to reach each cell
        best[0][0] = 0
        heap = [(0, 0, 0)]  # (effort, r, c)
        while heap:
            effort, r, c = heapq.heappop(heap)
            if r == rows - 1 and c == cols - 1:
                return effort  # first pop of the target is final
            if effort > best[r][c]:
                continue  # stale entry
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols:
                    cand = max(effort, abs(heights[nr][nc] - heights[r][c]))
                    if cand < best[nr][nc]:
                        best[nr][nc] = cand
                        heapq.heappush(heap, (cand, nr, nc))
        return 0
