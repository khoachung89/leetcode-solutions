from typing import List


class Solution:
    def maximizeSumOfWeights(self, edges: List[List[int]], k: int) -> int:
        n = len(edges) + 1
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))
        # iterative DFS order from root 0
        parent = [-1] * n
        order = []
        stack = [0]
        seen = [False] * n
        seen[0] = True
        while stack:
            u = stack.pop()
            order.append(u)
            for v, _ in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    stack.append(v)
        # keep0[u]: best in u's subtree when u may keep up to k child edges
        # keep1[u]: same but at most k - 1 (the edge to the parent is kept)
        keep0 = [0] * n
        keep1 = [0] * n
        for u in reversed(order):
            base = 0
            gains = []
            for v, w in adj[u]:
                if v == parent[u]:
                    continue
                base += keep0[v]
                g = w + keep1[v] - keep0[v]
                if g > 0:
                    gains.append(g)
            gains.sort(reverse=True)
            keep0[u] = base + sum(gains[:k])
            keep1[u] = base + sum(gains[:k - 1])
        return keep0[0]
