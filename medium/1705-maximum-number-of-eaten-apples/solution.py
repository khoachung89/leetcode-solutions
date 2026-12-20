import heapq
from typing import List


class Solution:
    def eatenApples(self, apples: List[int], days: List[int]) -> int:
        heap = []  # [rot_day, count]: apples still good on days < rot_day
        eaten = 0
        n = len(apples)
        day = 0
        while day < n or heap:
            if day < n and apples[day] > 0:
                heapq.heappush(heap, [day + days[day], apples[day]])
            while heap and (heap[0][0] <= day or heap[0][1] == 0):
                heapq.heappop(heap)  # rotten or used up
            if not heap:
                day += 1
                continue
            if day < n:
                heap[0][1] -= 1  # eat one from the batch that rots first
                eaten += 1
                day += 1
            else:
                # No new apples arrive: eat from this batch until it rots or runs out.
                rot, count = heapq.heappop(heap)
                take = min(count, rot - day)
                eaten += take
                day += take
        return eaten
