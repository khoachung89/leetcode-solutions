import heapq
from typing import List


class Solution:
    def minCost(self, m: int, n: int, penalty: List[List[int]]) -> int:
        # Dijkstra over states (cell, parity of the next action).
        # p = 1: next action is odd-numbered (right/down are free of penalty);
        # p = 0: next action is even-numbered (left/up are free of penalty).
        INF = float("inf")
        dist = [INF] * (m * n * 2)
        start = 1  # cell 0, parity 1
        dist[start] = 1
        heap = [(1, start)]
        moves = ((0, 1, True), (1, 0, True), (0, -1, False), (-1, 0, False))
        while heap:
            d, s = heapq.heappop(heap)
            if d > dist[s]:
                continue
            cell, p = s >> 1, s & 1
            i, j = divmod(cell, n)
            if i == m - 1 and j == n - 1:
                return d
            pen = penalty[i][j]
            q = 1 - p
            # Wait in place: pay the penalty, parity flips.
            t = (cell << 1) | q
            nd = d + pen
            if nd < dist[t]:
                dist[t] = nd
                heapq.heappush(heap, (nd, t))
            for di, dj, forward in moves:
                ni, nj = i + di, j + dj
                if 0 <= ni < m and 0 <= nj < n:
                    cost = (ni + 1) * (nj + 1)
                    if forward != (p == 1):
                        cost += pen
                    t = ((ni * n + nj) << 1) | q
                    nd = d + cost
                    if nd < dist[t]:
                        dist[t] = nd
                        heapq.heappush(heap, (nd, t))
        return -1
