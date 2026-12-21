from bisect import bisect_right
from typing import List


class Solution:
    def countTasks(self, tasks: List[int], shifts: List[int]) -> List[int]:
        # Track only `done`, the total work completed since the last restart.
        # Prefix sums tell how many tasks are fully finished for a given `done`.
        n = len(tasks)
        prefix = [0] * n
        run = 0
        for i, t in enumerate(tasks):
            run += t
            prefix[i] = run
        total = run
        done = 0
        ans = []
        for s in shifts:
            if done + s >= total:
                ans.append(0)  # everything finished; leftover time is dropped
                done = 0
            else:
                done += s
                ans.append(n - bisect_right(prefix, done))
        return ans
