from typing import List


class Solution:
    def subtreeInversionSum(self, edges: List[List[int]], nums: List[int], k: int) -> int:
        n = len(nums)
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        parent = [-1] * n
        order = [0]
        seen = [False] * n
        seen[0] = True
        for u in order:  # BFS order: parents before children
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    parent[v] = u
                    order.append(v)
        # dp[u][s][d]: best subtree sum of u when the sign inherited from above is
        # s (0: +, 1: -) and the nearest inverted ancestor is d edges up (d = k: far enough).
        # child[u][s][d] accumulates the children's dp values.
        child = [[[0] * (k + 1) for _ in range(2)] for _ in range(n)]
        dp = [None] * n
        for u in reversed(order):
            cs = child[u]
            cur = [[0] * (k + 1) for _ in range(2)]
            for s in range(2):
                val = nums[u] if s == 0 else -nums[u]
                for d in range(1, k + 1):
                    keep = val + cs[s][min(d + 1, k)]
                    if d == k:
                        keep = max(keep, -val + cs[1 - s][1])
                    cur[s][d] = keep
            dp[u] = cur
            p = parent[u]
            if p >= 0:
                ps = child[p]
                for s in range(2):
                    row, src = ps[s], cur[s]
                    for d in range(1, k + 1):
                        row[d] += src[d]
            child[u] = None
        return dp[0][0][k]
