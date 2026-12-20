import heapq
from typing import List


class Solution:
    def mostBooked(self, n: int, meetings: List[List[int]]) -> int:
        meetings = sorted(meetings)
        free = list(range(n))          # min-heap of free room numbers
        busy = []                      # min-heap of (end time, room)
        count = [0] * n
        for start, end in meetings:
            while busy and busy[0][0] <= start:
                _, room = heapq.heappop(busy)
                heapq.heappush(free, room)
            if free:
                room = heapq.heappop(free)
                heapq.heappush(busy, (end, room))
            else:
                finish, room = heapq.heappop(busy)
                heapq.heappush(busy, (finish + end - start, room))
            count[room] += 1
        best = 0
        for room in range(1, n):
            if count[room] > count[best]:
                best = room
        return best
