from typing import List


class Solution:
    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:
        INF = float("inf")
        cost = [INF] * n  # cheapest price using at most `round` flights
        cost[src] = 0
        for _ in range(k + 1):  # k stops = at most k + 1 flights
            nxt = cost[:]  # relax from the previous round only
            for u, v, price in flights:
                if cost[u] + price < nxt[v]:
                    nxt[v] = cost[u] + price
            cost = nxt
        return -1 if cost[dst] == INF else cost[dst]
