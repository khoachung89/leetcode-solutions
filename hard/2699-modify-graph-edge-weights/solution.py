import heapq
from typing import List


class Solution:
    def modifiedGraphEdges(self, n: int, edges: List[List[int]], source: int,
                           destination: int, target: int) -> List[List[int]]:
        adj = [[] for _ in range(n)]
        for e, (a, b, _) in enumerate(edges):
            adj[a].append((b, e))
            adj[b].append((a, e))
        INF = float("inf")

        def dijkstra(dist, first=None, diff=0):
            # first is None: every -1 edge counts as weight 1 (the lowest it can be).
            # Otherwise: when a -1 edge u - v is first used from u, raise it so that
            # dist[u] + w reaches first[v] + diff, the distance v "should" have.
            dist[source] = 0
            heap = [(0, source)]
            while heap:
                d, u = heapq.heappop(heap)
                if d > dist[u]:
                    continue
                for v, e in adj[u]:
                    w = edges[e][2]
                    if w == -1:
                        w = 1
                        if first is not None:
                            need = first[v] + diff - d
                            if need > 1:
                                edges[e][2] = w = need
                    if d + w < dist[v]:
                        dist[v] = d + w
                        heapq.heappush(heap, (d + w, v))

        first = [INF] * n
        dijkstra(first)
        diff = target - first[destination]
        if diff < 0:
            return []           # even all-ones is too long
        second = [INF] * n
        dijkstra(second, first, diff)
        if second[destination] != target:
            return []           # the fixed edges already give a shorter path
        for e in edges:
            if e[2] == -1:
                e[2] = 1        # these edges were used as weight 1
        return edges
