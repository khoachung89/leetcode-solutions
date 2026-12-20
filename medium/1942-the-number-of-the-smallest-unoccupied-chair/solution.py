import heapq
from typing import List


class Solution:
    def smallestChair(self, times: List[List[int]], targetFriend: int) -> int:
        order = sorted(range(len(times)), key=lambda i: times[i][0])
        free = []        # chairs freed by people who left (min-heap)
        busy = []        # (leaving time, chair) of seated people
        next_new = 0     # smallest chair never used so far
        for i in order:
            arrive, leave = times[i]
            while busy and busy[0][0] <= arrive:
                heapq.heappush(free, heapq.heappop(busy)[1])
            if free:
                chair = heapq.heappop(free)
            else:
                chair = next_new
                next_new += 1
            if i == targetFriend:
                return chair
            heapq.heappush(busy, (leave, chair))
        return -1
