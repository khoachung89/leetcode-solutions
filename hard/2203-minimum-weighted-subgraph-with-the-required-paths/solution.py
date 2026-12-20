import heapq
from typing import List


class Solution:
    def minimumWeight(self, n: int, edges: List[List[int]], src1: int, src2: int, dest: int) -> int:
        fwd = [[] for _ in range(n)]
        rev = [[] for _ in range(n)]
        for u, v, w in edges:
            fwd[u].append((v, w))
            rev[v].append((u, w))

        def dijkstra(graph, start):
            dist = [float("inf")] * n
            dist[start] = 0
            heap = [(0, start)]
            while heap:
                d, u = heapq.heappop(heap)
                if d > dist[u]:
                    continue
                for v, w in graph[u]:
                    nd = d + w
                    if nd < dist[v]:
                        dist[v] = nd
                        heapq.heappush(heap, (nd, v))
            return dist

        d1 = dijkstra(fwd, src1)
        d2 = dijkstra(fwd, src2)
        d3 = dijkstra(rev, dest)  # distance from each node to dest
        best = min(d1[v] + d2[v] + d3[v] for v in range(n))
        return -1 if best == float("inf") else best
