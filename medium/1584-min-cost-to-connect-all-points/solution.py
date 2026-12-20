from typing import List


class Solution:
    def minCostConnectPoints(self, points: List[List[int]]) -> int:
        n = len(points)
        INF = float("inf")
        dist = [INF] * n  # cheapest edge from the tree to each point
        in_tree = [False] * n
        dist[0] = 0
        total = 0
        for _ in range(n):
            # Pick the closest point not yet in the tree (dense Prim, no heap).
            u = -1
            for i in range(n):
                if not in_tree[i] and (u == -1 or dist[i] < dist[u]):
                    u = i
            in_tree[u] = True
            total += dist[u]
            ux, uy = points[u]
            for v in range(n):
                if not in_tree[v]:
                    d = abs(points[v][0] - ux) + abs(points[v][1] - uy)
                    if d < dist[v]:
                        dist[v] = d
        return total
