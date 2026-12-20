from typing import List


class Solution:
    def findMinDifference(self, timePoints: List[str]) -> int:
        day = 24 * 60
        if len(timePoints) > day:
            return 0  # pigeonhole: some minute repeats
        seen = [False] * day
        for t in timePoints:
            m = int(t[:2]) * 60 + int(t[3:])
            if seen[m]:
                return 0
            seen[m] = True
        # Walk the minutes in order; compare neighbours, then wrap last -> first.
        first = prev = -1
        best = day
        for m in range(day):
            if not seen[m]:
                continue
            if prev >= 0:
                best = min(best, m - prev)
            else:
                first = m
            prev = m
        return min(best, first + day - prev)
