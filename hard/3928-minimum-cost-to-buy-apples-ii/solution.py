import heapq
from typing import List


class Solution:
    def minCost(self, n: int, prices: List[int], roads: List[List[int]]) -> List[int]:
        adj = [[] for _ in range(n)]
        for u, v, c, t in roads:
            adj[u].append((v, c, c * t))
            adj[v].append((u, c, c * t))
        ans = []
        for s in range(n):
            # layered Dijkstra: state 2*v is "at v, empty", 2*v+1 is "at v, carrying apples"
            # buying at v moves 2*v -> 2*v+1 for prices[v]; we need the cost to reach 2*s+1
            limit = prices[s]  # buying at home is always possible
            dist = {2 * s: 0}
            heap = [(0, 2 * s)]
            while heap:
                d, state = heapq.heappop(heap)
                if d > dist.get(state, limit) or d >= limit:
                    continue
                if state == 2 * s + 1:
                    limit = d
                    break
                v, loaded = state >> 1, state & 1
                nxt = []
                if not loaded:
                    nxt.append((d + prices[v], 2 * v + 1))
                for w, c, ct in adj[v]:
                    nxt.append((d + (ct if loaded else c), 2 * w + loaded))
                for nd, ns in nxt:
                    if nd < limit and nd < dist.get(ns, limit):
                        dist[ns] = nd
                        heapq.heappush(heap, (nd, ns))
            ans.append(limit)
        return ans
