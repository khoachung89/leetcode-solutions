from typing import List


class Solution:
    def findMinimumTime(self, tasks: List[List[int]]) -> int:
        tasks = sorted(tasks, key=lambda t: t[1])
        limit = max(t[1] for t in tasks)
        on = [False] * (limit + 1)
        total = 0
        for start, end, duration in tasks:
            need = duration - sum(1 for s in range(start, end + 1) if on[s])
            s = end
            while need > 0:
                if not on[s]:
                    on[s] = True
                    need -= 1
                    total += 1
                s -= 1
        return total
