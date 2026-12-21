from typing import List


class Solution:
    def maxFreeTime(self, eventTime: int, k: int, startTime: List[int], endTime: List[int]) -> int:
        n = len(startTime)
        # gaps[i] = free time before meeting i; gaps[n] = free time after the last one
        gaps = [startTime[0]] + [startTime[i] - endTime[i - 1] for i in range(1, n)] + [eventTime - endTime[-1]]
        w = min(k + 1, n + 1)  # moving k meetings merges k + 1 neighbouring gaps
        cur = sum(gaps[:w])
        best = cur
        for i in range(w, n + 1):
            cur += gaps[i] - gaps[i - w]
            best = max(best, cur)
        return best
