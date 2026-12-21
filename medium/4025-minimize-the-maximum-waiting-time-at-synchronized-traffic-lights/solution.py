from typing import List


class Solution:
    def minPenalty(self, period: int, lights: List[int], arrivalTime: List[int]) -> int:
        # A longer green phase is never worse for any car, so every car takes the longest one.
        green = max(lights)
        worst = 0
        for t in arrivalTime:
            r = t % period
            if r >= green:
                worst = max(worst, period - r)
        return worst
