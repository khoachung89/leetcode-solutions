from typing import List


class Solution:
    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:
        INF = float("inf")
        adj = [[] for _ in range(n + 1)]
        for u, v, w in times:
            adj[u].append((v, w))
        dist = [INF] * (n + 1)
        done = [False] * (n + 1)
        dist[k] = 0
        # Dense Dijkstra: n is small, so picking the closest node by scanning is enough.
        for _ in range(n):
            u, best = -1, INF
            for v in range(1, n + 1):
                if not done[v] and dist[v] < best:
                    u, best = v, dist[v]
            if u == -1:
                break
            done[u] = True
            for v, w in adj[u]:
                if best + w < dist[v]:
                    dist[v] = best + w
        ans = max(dist[1:])
        return -1 if ans == INF else ans
