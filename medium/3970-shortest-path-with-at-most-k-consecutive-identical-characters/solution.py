import heapq
from typing import List


class Solution:
    def shortestPath(self, n: int, edges: List[List[int]], labels: str, k: int) -> int:
        if n == 1:
            return 0
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
        # state (node, run): run = length of the block of equal labels ending at node
        width = k + 1
        INF = float("inf")
        dist = [INF] * (n * width)
        dist[0 * width + 1] = 0
        heap = [(0, 0, 1)]
        while heap:
            d, u, run = heapq.heappop(heap)
            if d > dist[u * width + run]:
                continue
            if u == n - 1:
                return d  # first time the target is popped is optimal
            for v, w in adj[u]:
                nrun = run + 1 if labels[v] == labels[u] else 1
                if nrun > k:
                    continue
                nd = d + w
                idx = v * width + nrun
                if nd < dist[idx]:
                    dist[idx] = nd
                    heapq.heappush(heap, (nd, v, nrun))
        return -1
