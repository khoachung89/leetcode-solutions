from collections import deque
from typing import List


class Solution:
    def findMaxPathScore(self, edges: List[List[int]], online: List[bool], k: int) -> int:
        n = len(online)
        # keep only edges whose both ends are online
        good = [(u, v, c) for u, v, c in edges if online[u] and online[v]]
        adj = [[] for _ in range(n)]
        indeg = [0] * n
        for u, v, c in good:
            adj[u].append((v, c))
            indeg[v] += 1
        # topological order of the DAG (Kahn)
        order = []
        q = deque(i for i in range(n) if indeg[i] == 0)
        while q:
            u = q.popleft()
            order.append(u)
            for v, _ in adj[u]:
                indeg[v] -= 1
                if indeg[v] == 0:
                    q.append(v)

        INF = float("inf")

        def feasible(limit: int) -> bool:
            # cheapest path 0 -> n-1 using only edges with cost >= limit
            dist = [INF] * n
            dist[0] = 0
            for u in order:
                du = dist[u]
                if du == INF:
                    continue
                for v, c in adj[u]:
                    if c >= limit and du + c < dist[v]:
                        dist[v] = du + c
            return dist[n - 1] <= k

        costs = sorted({c for _, _, c in good})
        if not costs or not feasible(costs[0]):
            return -1
        lo, hi = 0, len(costs) - 1  # costs[lo] is always feasible
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if feasible(costs[mid]):
                lo = mid
            else:
                hi = mid - 1
        return costs[lo]
