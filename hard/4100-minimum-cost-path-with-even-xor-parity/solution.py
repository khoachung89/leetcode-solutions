from typing import List


class Solution:
    def minActivationCost(self, edges: List[List[int]], values: List[int]) -> int:
        n = len(values)
        adj = [[] for _ in range(n)]
        for u, v, c in edges:
            adj[u].append((v, c))
            adj[v].append((u, c))
        # popcount(x ^ y) has the parity of popcount(x) + popcount(y), so only each node's parity matters.
        bit = [bin(x).count("1") & 1 for x in values]

        # Iterative DFS order from node 0 (parents before children).
        parent = [-1] * n
        up_cost = [0] * n
        order = []
        seen = [False] * n
        seen[0] = True
        stack = [0]
        while stack:
            u = stack.pop()
            order.append(u)
            for v, c in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    up_cost[v] = c
                    stack.append(v)

        INF = float("inf")
        # down[u][p]: cheapest path from u down into its subtree (u alone counts) with node parity p.
        down = [[INF, INF] for _ in range(n)]
        for u in range(n):
            down[u][bit[u]] = 0
        best = INF
        for v in reversed(order):
            u = parent[v]
            if u < 0:
                continue
            c = up_cost[v]
            du, dv = down[u], down[v]
            # Join a path ending at u with one going down through v: total parity p ^ p = 0.
            for p in range(2):
                if dv[p] + c + du[p] < best:
                    best = dv[p] + c + du[p]
            for q in range(2):
                if dv[q] + c < du[bit[u] ^ q]:
                    du[bit[u] ^ q] = dv[q] + c
        return -1 if best == INF else best
