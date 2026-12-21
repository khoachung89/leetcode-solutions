from typing import List


class Solution:
    def maxFreeTime(self, eventTime: int, startTime: List[int], endTime: List[int]) -> int:
        n = len(startTime)
        gaps = [startTime[0]] + [startTime[i] - endTime[i - 1] for i in range(1, n)] + [eventTime - endTime[-1]]
        pre = [0] * (n + 1)  # pre[j] = max(gaps[0..j])
        suf = [0] * (n + 2)  # suf[j] = max(gaps[j..n]); suf[n + 1] = 0
        pre[0] = gaps[0]
        for j in range(1, n + 1):
            pre[j] = max(pre[j - 1], gaps[j])
        for j in range(n, -1, -1):
            suf[j] = max(suf[j + 1], gaps[j])
        best = 0
        for i in range(n):
            d = endTime[i] - startTime[i]
            merged = gaps[i] + gaps[i + 1]
            fits_elsewhere = (i >= 1 and pre[i - 1] >= d) or suf[i + 2] >= d
            best = max(best, merged + d if fits_elsewhere else merged)
        return best
