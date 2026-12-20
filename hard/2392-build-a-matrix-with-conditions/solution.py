from collections import deque
from typing import List


class Solution:
    def buildMatrix(self, k: int, rowConditions: List[List[int]], colConditions: List[List[int]]) -> List[List[int]]:
        def topo(conditions):
            """Kahn's algorithm on 1..k; returns value -> position, or None on a cycle."""
            out = [[] for _ in range(k + 1)]
            indeg = [0] * (k + 1)
            for a, b in conditions:
                out[a].append(b)
                indeg[b] += 1
            queue = deque(v for v in range(1, k + 1) if indeg[v] == 0)
            pos = [0] * (k + 1)
            placed = 0
            while queue:
                v = queue.popleft()
                pos[v] = placed
                placed += 1
                for w in out[v]:
                    indeg[w] -= 1
                    if indeg[w] == 0:
                        queue.append(w)
            return pos if placed == k else None

        row = topo(rowConditions)
        col = topo(colConditions)
        if row is None or col is None:
            return []
        matrix = [[0] * k for _ in range(k)]
        for v in range(1, k + 1):
            matrix[row[v]][col[v]] = v
        return matrix
