from typing import List


class Solution:
    def taskSchedulerII(self, tasks: List[int], space: int) -> int:
        next_free = {}  # task type -> first day it may run again
        day = 0
        for t in tasks:
            day = max(day + 1, next_free.get(t, 0))
            next_free[t] = day + space + 1
        return day
