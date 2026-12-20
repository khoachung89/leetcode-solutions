from collections import deque
from typing import List


class Solution:
    def maximumRobots(self, chargeTimes: List[int], runningCosts: List[int], budget: int) -> int:
        dq = deque()  # indices in the window, chargeTimes decreasing from front to back
        best = left = 0
        run_sum = 0
        for right, charge in enumerate(chargeTimes):
            while dq and chargeTimes[dq[-1]] <= charge:
                dq.pop()
            dq.append(right)
            run_sum += runningCosts[right]
            # shrink while the window [left, right] is too expensive
            while dq and chargeTimes[dq[0]] + (right - left + 1) * run_sum > budget:
                if dq[0] == left:
                    dq.popleft()
                run_sum -= runningCosts[left]
                left += 1
            best = max(best, right - left + 1)
        return best
