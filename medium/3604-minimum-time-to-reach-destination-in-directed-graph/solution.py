import heapq
from typing import List


class Solution:
    def minTime(self, n: int, edges: List[List[int]]) -> int:
        adj = [[] for _ in range(n)]
        for u, v, start, end in edges:
            adj[u].append((v, start, end))

        inf = float("inf")
        dist = [inf] * n  # earliest arrival time at each node
        dist[0] = 0
        heap = [(0, 0)]
        while heap:
            t, u = heapq.heappop(heap)
            if t > dist[u]:
                continue
            if u == n - 1:
                return t
            for v, start, end in adj[u]:
                if t > end:
                    continue  # the edge has already closed
                arrive = max(t, start) + 1  # wait until it opens, then cross
                if arrive < dist[v]:
                    dist[v] = arrive
                    heapq.heappush(heap, (arrive, v))
        return -1
