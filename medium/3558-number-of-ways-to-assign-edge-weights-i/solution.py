from collections import deque
from typing import List


class Solution:
    def assignEdgeWeights(self, edges: List[List[int]]) -> int:
        MOD = 10**9 + 7
        n = len(edges) + 1
        adj = [[] for _ in range(n + 1)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        depth = [-1] * (n + 1)
        depth[1] = 0
        q = deque([1])
        max_depth = 0
        while q:
            u = q.popleft()
            max_depth = max(max_depth, depth[u])
            for v in adj[u]:
                if depth[v] < 0:
                    depth[v] = depth[u] + 1
                    q.append(v)
        # Free choice on all edges but one; the last edge fixes the parity.
        return pow(2, max_depth - 1, MOD)
