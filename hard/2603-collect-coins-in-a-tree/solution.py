from collections import deque
from typing import List


class Solution:
    def collectTheCoins(self, coins: List[int], edges: List[List[int]]) -> int:
        n = len(coins)
        adj = [[] for _ in range(n)]
        deg = [0] * n
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
            deg[u] += 1
            deg[v] += 1
        removed = [False] * n

        # 1. Peel off leaves without coins, repeatedly.
        queue = deque(u for u in range(n) if deg[u] == 1 and coins[u] == 0)
        while queue:
            u = queue.popleft()
            removed[u] = True
            for v in adj[u]:
                if not removed[v]:
                    deg[v] -= 1
                    if deg[v] == 1 and coins[v] == 0:
                        queue.append(v)

        # 2. Every leaf now has a coin; two rounds of leaf removal drop the
        #    vertices whose coins are within distance 2 of a kept vertex.
        for _ in range(2):
            leaves = [u for u in range(n) if not removed[u] and deg[u] == 1]
            for u in leaves:
                removed[u] = True
            for u in leaves:
                for v in adj[u]:
                    if not removed[v]:
                        deg[v] -= 1

        remaining = n - sum(removed)
        return max(0, (remaining - 1) * 2)
