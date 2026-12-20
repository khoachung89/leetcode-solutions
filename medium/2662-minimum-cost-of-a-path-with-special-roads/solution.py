from typing import List


class Solution:
    def minimumCost(self, start: List[int], target: List[int], specialRoads: List[List[int]]) -> int:
        tx, ty = target
        # node 0 is the start, node j + 1 is the end point of road j
        pts = [tuple(start)] + [(r[2], r[3]) for r in specialRoads]
        k = len(pts)
        INF = float("inf")
        dist = [INF] * k
        dist[0] = 0
        done = [False] * k
        best = abs(tx - start[0]) + abs(ty - start[1])  # walk straight to the target
        for _ in range(k):
            u = -1
            for v in range(k):
                if not done[v] and (u == -1 or dist[v] < dist[u]):
                    u = v
            if dist[u] == INF:
                break
            done[u] = True
            ux, uy = pts[u]
            best = min(best, dist[u] + abs(tx - ux) + abs(ty - uy))
            for j, (x1, y1, x2, y2, cost) in enumerate(specialRoads):
                # walk to the road's start, then take the road
                nd = dist[u] + abs(x1 - ux) + abs(y1 - uy) + cost
                if nd < dist[j + 1]:
                    dist[j + 1] = nd
        return best
