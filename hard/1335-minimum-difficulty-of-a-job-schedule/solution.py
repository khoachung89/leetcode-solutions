from typing import List


class Solution:
    def minDifficulty(self, jobDifficulty: List[int], d: int) -> int:
        n = len(jobDifficulty)
        if n < d:
            return -1  # every day needs at least one job
        INF = float("inf")
        # prev[i] = best total for the first i jobs using the days planned so far
        prev = [INF] * (n + 1)
        prev[0] = 0
        for day in range(1, d + 1):
            cur = [INF] * (n + 1)
            # the first i jobs over `day` days: i >= day, and leave room for the remaining days
            for i in range(day, n - (d - day) + 1):
                hardest = 0
                # the last day does jobs p .. i-1
                for p in range(i - 1, day - 2, -1):
                    hardest = max(hardest, jobDifficulty[p])
                    if prev[p] + hardest < cur[i]:
                        cur[i] = prev[p] + hardest
            prev = cur
        return prev[n]
