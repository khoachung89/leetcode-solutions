from typing import List


class Solution:
    def minTimeMaxPower(self, n: int, edges: List[List[int]], power: int, cost: List[int], source: int, target: int) -> List[int]:
        INF = float("inf")
        # dist[p][v] = least time to stand at v with exactly p power left
        dist = [[INF] * n for _ in range(power + 1)]
        dist[power][source] = 0
        # every move spends cost >= 1, so power only falls: sweep levels from high to low
        for p in range(power, 0, -1):
            row = dist[p]
            for u, v, t in edges:
                if row[u] < INF and p >= cost[u]:
                    q = p - cost[u]
                    if row[u] + t < dist[q][v]:
                        dist[q][v] = row[u] + t
        best_time, best_power = INF, -1
        for p in range(power, -1, -1):  # high power first, so ties keep the larger power
            if dist[p][target] < best_time:
                best_time, best_power = dist[p][target], p
        return [-1, -1] if best_time == INF else [best_time, best_power]
