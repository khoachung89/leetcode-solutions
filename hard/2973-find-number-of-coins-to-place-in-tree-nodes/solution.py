from typing import List


class Solution:
    def placedCoins(self, edges: List[List[int]], cost: List[int]) -> List[int]:
        n = len(cost)
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        # iterative DFS order from the root, so deep trees do not overflow the stack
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
        size = [1] * n
        # keep[u]: the 3 largest and 2 smallest costs of u's subtree (sorted)
        keep = [[c] for c in cost]
        ans = [0] * n
        for u in reversed(order):  # children are finished before their parent
            vals = sorted(keep[u])
            if len(vals) > 5:
                vals = vals[:2] + vals[-3:]
            keep[u] = vals
            if size[u] < 3:
                ans[u] = 1
            else:
                best = max(vals[-1] * vals[-2] * vals[-3], vals[0] * vals[1] * vals[-1])
                ans[u] = max(best, 0)
            p = parent[u]
            if p >= 0:
                size[p] += size[u]
                keep[p].extend(vals)
        return ans
