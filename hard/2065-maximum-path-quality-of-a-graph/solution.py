from typing import List


class Solution:
    def maximalPathQuality(self, values: List[int], edges: List[List[int]], maxTime: int) -> int:
        n = len(values)
        adj = [[] for _ in range(n)]
        for u, v, t in edges:
            adj[u].append((v, t))
            adj[v].append((u, t))

        visits = [0] * n  # how many times the current path is on each node
        visits[0] = 1
        best = 0

        def dfs(node: int, time_left: int, quality: int) -> None:
            nonlocal best
            if node == 0:
                best = max(best, quality)
            for nxt, t in adj[node]:
                if t <= time_left:
                    gain = values[nxt] if visits[nxt] == 0 else 0
                    visits[nxt] += 1
                    dfs(nxt, time_left - t, quality + gain)
                    visits[nxt] -= 1

        dfs(0, maxTime, values[0])
        return best
