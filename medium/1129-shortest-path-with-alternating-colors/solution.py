from collections import deque
from typing import List


class Solution:
    def shortestAlternatingPaths(self, n: int, redEdges: List[List[int]], blueEdges: List[List[int]]) -> List[int]:
        # adj[c][u] = nodes reachable from u by an edge of color c (0 red, 1 blue).
        adj = [[[] for _ in range(n)] for _ in range(2)]
        for u, v in redEdges:
            adj[0][u].append(v)
        for u, v in blueEdges:
            adj[1][u].append(v)
        # State (node, color of the edge used to arrive). Node 0 starts with both colors,
        # so the first edge may be either.
        seen = [[False] * n for _ in range(2)]
        seen[0][0] = seen[1][0] = True
        answer = [-1] * n
        answer[0] = 0
        queue = deque([(0, 0, 0), (0, 1, 0)])  # (node, last color, distance)
        while queue:
            u, last, d = queue.popleft()
            nxt = 1 - last  # the next edge must have the other color
            for v in adj[nxt][u]:
                if not seen[nxt][v]:
                    seen[nxt][v] = True
                    if answer[v] == -1:
                        answer[v] = d + 1  # BFS: the first arrival is the shortest
                    queue.append((v, nxt, d + 1))
        return answer
