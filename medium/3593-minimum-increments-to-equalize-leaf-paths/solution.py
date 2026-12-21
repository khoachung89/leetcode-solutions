from typing import List


class Solution:
    def minIncrease(self, n: int, edges: List[List[int]], cost: List[int]) -> int:
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        parent = [-1] * n
        order = []
        seen = [False] * n
        seen[0] = True
        stack = [0]
        while stack:
            u = stack.pop()
            order.append(u)
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    stack.append(v)

        best = [0] * n  # heaviest path from a node down to a leaf
        top = [0] * n   # largest best[] among a node's children
        changes = 0
        # children before parents; first gather each node's best child, then count the lighter ones
        for u in reversed(order):
            best[u] = cost[u] + top[u]
            p = parent[u]
            if p != -1 and best[u] > top[p]:
                top[p] = best[u]
        for u in range(1, n):
            if best[u] < top[parent[u]]:
                changes += 1  # raise this child's own cost to catch up with its heaviest sibling
        return changes
