from collections import deque
from typing import List


class Solution:
    def minimumDiameterAfterMerge(self, edges1: List[List[int]], edges2: List[List[int]]) -> int:
        d1 = self._diameter(edges1)
        d2 = self._diameter(edges2)
        # Join the two centres: each side contributes its radius ceil(d / 2), plus the new edge.
        return max(d1, d2, (d1 + 1) // 2 + (d2 + 1) // 2 + 1)

    def _diameter(self, edges: List[List[int]]) -> int:
        n = len(edges) + 1
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)

        def bfs(start: int):
            dist = [-1] * n
            dist[start] = 0
            q = deque([start])
            far = start
            while q:
                u = q.popleft()
                if dist[u] > dist[far]:
                    far = u
                for v in adj[u]:
                    if dist[v] < 0:
                        dist[v] = dist[u] + 1
                        q.append(v)
            return far, dist[far]

        a, _ = bfs(0)  # the farthest node from any node is one end of a diameter
        _, d = bfs(a)
        return d
