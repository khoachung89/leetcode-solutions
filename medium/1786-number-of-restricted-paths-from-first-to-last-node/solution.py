import heapq
from typing import List


class Solution:
    def countRestrictedPaths(self, n: int, edges: List[List[int]]) -> int:
        MOD = 10**9 + 7
        graph = [[] for _ in range(n + 1)]
        for u, v, w in edges:
            graph[u].append((v, w))
            graph[v].append((u, w))

        # Dijkstra from the last node: dist[x] = shortest distance from x to n.
        INF = float("inf")
        dist = [INF] * (n + 1)
        dist[n] = 0
        heap = [(0, n)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue  # stale entry
            for v, w in graph[u]:
                if d + w < dist[v]:
                    dist[v] = d + w
                    heapq.heappush(heap, (dist[v], v))

        # ways[x] = restricted paths from x to n. A step must go to a strictly
        # smaller dist, so process nodes by increasing dist (a topological order).
        ways = [0] * (n + 1)
        ways[n] = 1
        for u in sorted(range(1, n + 1), key=lambda x: dist[x]):
            if u == n:
                continue
            total = 0
            for v, _ in graph[u]:
                if dist[v] < dist[u]:
                    total += ways[v]
            ways[u] = total % MOD
            if u == 1:
                break
        return ways[1]
