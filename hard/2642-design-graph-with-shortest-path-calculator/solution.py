import heapq
from typing import List


class Graph:
    def __init__(self, n: int, edges: List[List[int]]):
        self.adj = [[] for _ in range(n)]  # node -> list of (to, cost)
        for edge in edges:
            self.addEdge(edge)

    def addEdge(self, edge: List[int]) -> None:
        a, b, cost = edge
        self.adj[a].append((b, cost))

    def shortestPath(self, node1: int, node2: int) -> int:
        dist = [float("inf")] * len(self.adj)
        dist[node1] = 0
        heap = [(0, node1)]
        while heap:
            d, u = heapq.heappop(heap)
            if u == node2:
                return d            # the first time node2 is popped its distance is final
            if d > dist[u]:
                continue
            for v, cost in self.adj[u]:
                if d + cost < dist[v]:
                    dist[v] = d + cost
                    heapq.heappush(heap, (d + cost, v))
        return -1
