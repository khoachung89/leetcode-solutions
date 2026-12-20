from typing import List


class Solution:
    def minTrioDegree(self, n: int, edges: List[List[int]]) -> int:
        adj = [set() for _ in range(n + 1)]
        for u, v in edges:
            adj[u].add(v)
            adj[v].add(u)
        best = float("inf")
        for u, v in edges:
            # every common neighbour w closes a triangle u-v-w
            for w in adj[u] & adj[v]:
                # each trio member has 2 edges inside the trio
                deg = len(adj[u]) + len(adj[v]) + len(adj[w]) - 6
                if deg < best:
                    best = deg
        return -1 if best == float("inf") else best
