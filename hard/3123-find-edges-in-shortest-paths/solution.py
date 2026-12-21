import heapq
from typing import List


class Solution:
    def findAnswer(self, n: int, edges: List[List[int]]) -> List[bool]:
        adj = [[] for _ in range(n)]
        for a, b, w in edges:
            adj[a].append((b, w))
            adj[b].append((a, w))

        def dijkstra(src: int) -> List[float]:
            dist = [float("inf")] * n
            dist[src] = 0
            heap = [(0, src)]
            while heap:
                d, u = heapq.heappop(heap)
                if d > dist[u]:
                    continue
                for v, w in adj[u]:
                    if d + w < dist[v]:
                        dist[v] = d + w
                        heapq.heappush(heap, (dist[v], v))
            return dist

        from_start = dijkstra(0)
        from_end = dijkstra(n - 1)
        total = from_start[n - 1]
        if total == float("inf"):
            return [False] * len(edges)
        return [
            from_start[a] + w + from_end[b] == total or from_start[b] + w + from_end[a] == total
            for a, b, w in edges
        ]
