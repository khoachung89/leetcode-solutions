import heapq
from typing import List


class Solution:
    def minRefuelStops(self, target: int, startFuel: int, stations: List[List[int]]) -> int:
        # reach = farthest position we can get to with the stops chosen so far.
        # heap holds (negated) fuel of every station we have driven past but not used.
        heap = []
        reach = startFuel
        stops = 0
        i = 0
        while reach < target:
            while i < len(stations) and stations[i][0] <= reach:
                heapq.heappush(heap, -stations[i][1])
                i += 1
            if not heap:
                return -1
            reach += -heapq.heappop(heap)  # take the biggest tank we passed
            stops += 1
        return stops
