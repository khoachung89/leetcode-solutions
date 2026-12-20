from bisect import bisect_right
from typing import List


class Solution:
    def jobScheduling(self, startTime: List[int], endTime: List[int], profit: List[int]) -> int:
        jobs = sorted(zip(endTime, startTime, profit))
        ends = [e for e, _, _ in jobs]
        # best[i] = best profit using only the first i jobs (by end time)
        best = [0] * (len(jobs) + 1)
        for i, (end, start, gain) in enumerate(jobs):
            # number of jobs that end no later than this job starts
            j = bisect_right(ends, start, 0, i)
            best[i + 1] = max(best[i], best[j] + gain)
        return best[-1]
