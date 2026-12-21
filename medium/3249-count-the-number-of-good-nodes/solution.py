from typing import List


class Solution:
    def countGoodNodes(self, edges: List[List[int]]) -> int:
        n = len(edges) + 1
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        parent = [-1] * n
        order = []
        stack = [0]
        parent[0] = 0
        while stack:
            u = stack.pop()
            order.append(u)
            for v in adj[u]:
                if parent[v] == -1:
                    parent[v] = u
                    stack.append(v)
        parent[0] = -1

        size = [1] * n
        child_size = [0] * n   # size of the first child seen (0 = none yet)
        good = [True] * n
        for u in reversed(order):  # children before parents
            p = parent[u]
            if p < 0:
                continue
            size[p] += size[u]
            if child_size[p] == 0:
                child_size[p] = size[u]
            elif child_size[p] != size[u]:
                good[p] = False
        return sum(good)
