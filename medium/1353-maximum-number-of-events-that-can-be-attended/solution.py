import heapq
from typing import List


class Solution:
    def maxEvents(self, events: List[List[int]]) -> int:
        # Sweep the days; on each day attend the open event that ends soonest.
        events.sort()
        heap = []  # end days of events that have started and are still unattended
        i, n, day, attended = 0, len(events), 0, 0
        while i < n or heap:
            if not heap:
                day = max(day, events[i][0])  # jump over days with nothing open
            while i < n and events[i][0] <= day:
                heapq.heappush(heap, events[i][1])
                i += 1
            while heap and heap[0] < day:
                heapq.heappop(heap)  # already over, can no longer be attended
            if heap:
                heapq.heappop(heap)
                attended += 1
                day += 1
        return attended
