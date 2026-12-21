import heapq
import math
from typing import List


class Solution:
    def minTime(self, n: int, k: int, m: int, time: List[int], mul: List[float]) -> float:
        full = (1 << n) - 1
        # slowest person of every group
        slowest = [0] * (full + 1)
        for mask in range(1, full + 1):
            low = (mask & -mask).bit_length() - 1
            slowest[mask] = max(slowest[mask & (mask - 1)], time[low])
        pop = [bin(mask).count("1") for mask in range(full + 1)]

        # state: (people still at the camp, stage, boat side 0 = camp / 1 = far side)
        INF = math.inf
        dist = [[[INF, INF] for _ in range(m)] for _ in range(full + 1)]
        dist[full][0][0] = 0.0
        heap = [(0.0, full, 0, 0)]
        while heap:
            d, mask, stage, side = heapq.heappop(heap)
            if d > dist[mask][stage][side]:
                continue
            if mask == 0:
                return d
            if side == 0:
                # send any group of at most k people across
                sub = mask
                while sub:
                    if pop[sub] <= k:
                        t = slowest[sub] * mul[stage]
                        ns = (stage + math.floor(t)) % m
                        nm = mask ^ sub
                        nd = d + t
                        if nd < dist[nm][ns][1]:
                            dist[nm][ns][1] = nd
                            heapq.heappush(heap, (nd, nm, ns, 1))
                    sub = (sub - 1) & mask
            else:
                # one person on the far side brings the boat back
                there = full ^ mask
                for r in range(n):
                    if there >> r & 1:
                        t = time[r] * mul[stage]
                        ns = (stage + math.floor(t)) % m
                        nm = mask | (1 << r)
                        nd = d + t
                        if nd < dist[nm][ns][0]:
                            dist[nm][ns][0] = nd
                            heapq.heappush(heap, (nd, nm, ns, 0))
        return -1.0
