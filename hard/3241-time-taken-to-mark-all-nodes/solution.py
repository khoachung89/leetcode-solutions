from typing import List


class Solution:
    def timeTaken(self, edges: List[List[int]]) -> List[int]:
        n = len(edges) + 1
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        def cost(v: int) -> int:  # time to spread into node v
            return 1 if v % 2 == 1 else 2

        # Iterative DFS order from root 0.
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

        # best1/best2: two largest "cost(child) + down(child)", best_child: who gives best1.
        best1 = [0] * n
        best2 = [0] * n
        best_child = [-1] * n
        for u in reversed(order):
            p = parent[u]
            if p < 0:
                continue
            val = cost(u) + best1[u]
            if val > best1[p]:
                best2[p] = best1[p]
                best1[p] = val
                best_child[p] = u
            elif val > best2[p]:
                best2[p] = val

        # up[u]: longest time to reach the part of the tree above u, starting at u.
        up = [0] * n
        for u in order:
            for v in adj[u]:
                if v == parent[u]:
                    continue
                other = best2[u] if best_child[u] == v else best1[u]
                up[v] = cost(u) + max(up[u], other)

        return [max(best1[u], up[u]) for u in range(n)]
