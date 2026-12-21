from typing import List


class Solution:
    def maxKDivisibleComponents(self, n: int, edges: List[List[int]], values: List[int], k: int) -> int:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        # BFS order from node 0; parents come before children
        parent = [-1] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        for u in order:
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    order.append(v)
        rem = [v % k for v in values]  # subtree sum modulo k
        components = 0
        for u in reversed(order):
            if rem[u] == 0:
                components += 1  # cut the edge to the parent (or this is the root)
            elif parent[u] >= 0:
                rem[parent[u]] = (rem[parent[u]] + rem[u]) % k
        return components
