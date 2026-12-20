import heapq
from typing import List


class Solution:
    def getOrder(self, tasks: List[List[int]]) -> List[int]:
        order_by_arrival = sorted(range(len(tasks)), key=lambda i: tasks[i][0])
        ready = []  # (processing time, index)
        result = []
        time = 0
        j = 0
        n = len(tasks)
        while len(result) < n:
            if not ready and time < tasks[order_by_arrival[j]][0]:
                time = tasks[order_by_arrival[j]][0]  # CPU idles until the next arrival
            while j < n and tasks[order_by_arrival[j]][0] <= time:
                i = order_by_arrival[j]
                heapq.heappush(ready, (tasks[i][1], i))
                j += 1
            duration, i = heapq.heappop(ready)
            time += duration
            result.append(i)
        return result
