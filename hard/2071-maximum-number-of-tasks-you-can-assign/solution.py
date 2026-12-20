from collections import deque
from typing import List


class Solution:
    def maxTaskAssign(self, tasks: List[int], workers: List[int], pills: int, strength: int) -> int:
        tasks = sorted(tasks)
        workers = sorted(workers)
        m = len(workers)

        def can(k: int) -> bool:
            # the k easiest tasks against the k strongest workers, weakest of them first
            reachable = deque()  # tasks this worker could do with a pill, in increasing order
            t = 0
            left = pills
            for w in workers[m - k:]:
                while t < k and tasks[t] <= w + strength:
                    reachable.append(tasks[t])
                    t += 1
                if not reachable:
                    return False
                if reachable[0] <= w:
                    reachable.popleft()  # no pill needed: take the easiest task
                else:
                    if left == 0:
                        return False
                    left -= 1
                    reachable.pop()  # with a pill, take the hardest task we can reach
            return True

        lo, hi = 0, min(len(tasks), m)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if can(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
