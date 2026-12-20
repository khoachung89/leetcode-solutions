from collections import deque
from typing import List


class Solution:
    def findShortestCycle(self, n: int, edges: List[List[int]]) -> int:
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        best = float("inf")
        for source in range(n):
            dist = [-1] * n
            parent = [-1] * n
            dist[source] = 0
            queue = deque([source])
            while queue:
                u = queue.popleft()
                for v in adj[u]:
                    if dist[v] == -1:
                        dist[v] = dist[u] + 1
                        parent[v] = u
                        queue.append(v)
                    elif parent[u] != v:
                        # a non-tree edge closes a cycle through the source's BFS tree
                        best = min(best, dist[u] + dist[v] + 1)
        return -1 if best == float("inf") else best
