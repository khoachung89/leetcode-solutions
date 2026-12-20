from typing import List


class Solution:
    def maxOutput(self, n: int, edges: List[List[int]], price: List[int]) -> int:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        # iterative DFS order from node 0 (avoids deep recursion)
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
        # full[u]: best downward path from u, far end counted
        # cut[u]:  best downward path from u, far end left out
        full = [0] * n
        cut = [0] * n
        ans = 0
        for u in reversed(order):
            f, c = price[u], 0
            for v in adj[u]:
                if v == parent[u]:
                    continue
                # join the best branch seen so far with branch v; exactly one end is left out
                ans = max(ans, f + cut[v], c + full[v])
                f = max(f, full[v] + price[u])
                c = max(c, cut[v] + price[u])
            full[u], cut[u] = f, c
        return ans
