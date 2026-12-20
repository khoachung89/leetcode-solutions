import heapq
from typing import List


class Solution:
    def reachableNodes(self, edges: List[List[int]], maxMoves: int, n: int) -> int:
        # An edge split into cnt new nodes is a path of length cnt + 1 between its ends.
        adj = [[] for _ in range(n)]
        for u, v, cnt in edges:
            adj[u].append((v, cnt + 1))
            adj[v].append((u, cnt + 1))

        # Dijkstra over the original nodes only.
        INF = float("inf")
        dist = [INF] * n
        dist[0] = 0
        heap = [(0, 0)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue
            for v, w in adj[u]:
                nd = d + w
                if nd < dist[v]:
                    dist[v] = nd
                    heapq.heappush(heap, (nd, v))

        result = sum(1 for d in dist if d <= maxMoves)
        # Each edge: walk in from both ends with the moves left over; the two walks may overlap.
        for u, v, cnt in edges:
            from_u = max(0, maxMoves - dist[u]) if dist[u] != INF else 0
            from_v = max(0, maxMoves - dist[v]) if dist[v] != INF else 0
            result += min(cnt, from_u + from_v)
        return result
