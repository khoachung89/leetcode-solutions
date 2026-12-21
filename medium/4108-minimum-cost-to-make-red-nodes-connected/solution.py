from typing import List


class Solution:
    def minCost(self, n: int, colors: str, edges: List[List[int]]) -> int:
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        # BFS order from the root, so children come after their parent.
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
        size = [1] * n
        for u in reversed(order):
            if parent[u] >= 0:
                size[parent[u]] += size[u]
        # out_cost[u]: cost of making every node of u's subtree blue.
        # in_cost[u]: best cost inside u's subtree when u is red and the red
        #             nodes of the subtree form one component containing u.
        out_cost = [0] * n
        in_cost = [0] * n
        for u in range(n):
            if colors[u] == 'R':
                out_cost[u] = size[u]
            else:
                in_cost[u] = size[u]
        for u in reversed(order):
            p = parent[u]
            if p >= 0:
                out_cost[p] += out_cost[u]
                in_cost[p] += min(in_cost[u], out_cost[u])
        total_out = out_cost[0]
        best = total_out  # no red node at all
        for u in range(n):
            # u is the topmost red node; everything outside its subtree is blue.
            best = min(best, in_cost[u] + total_out - out_cost[u])
        return best
