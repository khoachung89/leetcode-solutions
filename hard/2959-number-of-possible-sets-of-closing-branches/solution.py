from typing import List


class Solution:
    def numberOfSets(self, n: int, maxDistance: int, roads: List[List[int]]) -> int:
        INF = float("inf")
        base = [[INF] * n for _ in range(n)]
        for u, v, w in roads:
            if w < base[u][v]:
                base[u][v] = base[v][u] = w
        count = 0
        for mask in range(1 << n):  # mask = branches that stay open
            nodes = [i for i in range(n) if mask >> i & 1]
            dist = [row[:] for row in base]
            for x in nodes:
                dist[x][x] = 0
            for m in nodes:  # Floyd-Warshall restricted to open branches
                dm = dist[m]
                for a in nodes:
                    da = dist[a]
                    if da[m] == INF:
                        continue
                    for b in nodes:
                        if da[m] + dm[b] < da[b]:
                            da[b] = da[m] + dm[b]
            if all(dist[a][b] <= maxDistance for a in nodes for b in nodes):
                count += 1
        return count
