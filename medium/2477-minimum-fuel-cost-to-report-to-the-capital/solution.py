from typing import List


class Solution:
    def minimumFuelCost(self, roads: List[List[int]], seats: int) -> int:
        n = len(roads) + 1
        adj = [[] for _ in range(n)]
        for a, b in roads:
            adj[a].append(b)
            adj[b].append(a)

        # Iterative DFS from the capital: record a parent and a visiting order.
        parent = [-1] * n
        order = []
        stack = [0]
        seen = [False] * n
        seen[0] = True
        while stack:
            u = stack.pop()
            order.append(u)
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    stack.append(v)

        # Children before parents: each node's subtree size is the number of
        # representatives crossing the edge to its parent, in ceil(size / seats) cars.
        size = [1] * n
        fuel = 0
        for u in reversed(order):
            if u == 0:
                continue
            fuel += (size[u] + seats - 1) // seats
            size[parent[u]] += size[u]
        return fuel
