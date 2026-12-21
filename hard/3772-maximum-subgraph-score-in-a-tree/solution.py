from typing import List


class Solution:
    def maxSubgraphScore(self, n: int, edges: List[List[int]], good: List[int]) -> List[int]:
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        val = [1 if g else -1 for g in good]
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
        # down[u]: best connected set inside u's subtree that contains u
        down = val[:]
        for u in reversed(order):
            p = parent[u]
            if p >= 0 and down[u] > 0:
                down[p] += down[u]
        # rerooting: ans[c] = down[c] + best gain from the part outside c's subtree
        ans = [0] * n
        ans[0] = down[0]
        for u in order:
            p = parent[u]
            if p >= 0:
                outside = ans[p] - max(down[u], 0)
                ans[u] = down[u] + max(outside, 0)
        return ans
