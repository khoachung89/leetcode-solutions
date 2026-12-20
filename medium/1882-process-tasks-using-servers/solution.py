import heapq
from typing import List


class Solution:
    def assignTasks(self, servers: List[int], tasks: List[int]) -> List[int]:
        free = [(w, i) for i, w in enumerate(servers)]  # (weight, index)
        heapq.heapify(free)
        busy = []  # (time it becomes free, weight, index)
        ans = []
        t = 0
        for j, dur in enumerate(tasks):
            t = max(t, j)  # task j arrives at second j
            if not free:
                t = max(t, busy[0][0])  # jump to the moment the first server frees up
            while busy and busy[0][0] <= t:
                _, w, i = heapq.heappop(busy)
                heapq.heappush(free, (w, i))
            w, i = heapq.heappop(free)
            ans.append(i)
            heapq.heappush(busy, (t + dur, w, i))
        return ans
