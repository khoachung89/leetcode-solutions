import heapq
from typing import List


class Solution:
    def minimumTime(self, n: int, edges: List[List[int]], disappear: List[int]) -> List[int]:
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))

        dist = [-1] * n
        best = [float("inf")] * n
        best[0] = 0
        heap = [(0, 0)]
        while heap:
            d, u = heapq.heappop(heap)
            if dist[u] != -1:
                continue  # already settled with a smaller time
            dist[u] = d
            for v, w in adj[u]:
                nd = d + w
                # only arrive if the node still exists at that moment
                if nd < disappear[v] and nd < best[v]:
                    best[v] = nd
                    heapq.heappush(heap, (nd, v))
        return dist
