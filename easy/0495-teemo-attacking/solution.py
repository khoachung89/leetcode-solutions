from typing import List


class Solution:
    def findPoisonedDuration(self, timeSeries: List[int], duration: int) -> int:
        if not timeSeries:
            return 0
        total = 0
        for i in range(len(timeSeries) - 1):
            # an attack counts fully unless the next one cuts it short
            total += min(duration, timeSeries[i + 1] - timeSeries[i])
        return total + duration
