from typing import List


class Solution:
    def minimumFinishTime(self, tires: List[List[int]], changeTime: int, numLaps: int) -> int:
        INF = float("inf")
        # best[k]: fastest way to drive k laps in a row on one tire, without changing.
        best = [INF] * (numLaps + 1)
        for f, r in tires:
            lap, total = f, 0
            for k in range(1, numLaps + 1):
                total += lap
                best[k] = min(best[k], total)
                lap *= r
                # A lap costing at least a change plus a fresh first lap is never worth driving.
                if lap >= changeTime + f:
                    break
        # dp[i]: fastest time for i laps; every stint pays changeTime, so dp[0] cancels the first one.
        dp = [INF] * (numLaps + 1)
        dp[0] = -changeTime
        for i in range(1, numLaps + 1):
            for k in range(1, i + 1):
                if best[k] == INF:
                    break
                dp[i] = min(dp[i], dp[i - k] + changeTime + best[k])
        return dp[numLaps]
