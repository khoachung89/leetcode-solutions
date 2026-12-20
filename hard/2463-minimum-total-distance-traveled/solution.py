from typing import List


class Solution:
    def minimumTotalDistance(self, robot: List[int], factory: List[List[int]]) -> int:
        robot = sorted(robot)
        factory = sorted(factory)
        n = len(robot)
        INF = float("inf")
        # dp[i]: cheapest way to repair the first i robots with the factories seen so far.
        dp = [0] + [INF] * n
        for pos, limit in factory:
            new = dp[:]  # this factory repairs nobody
            for i in range(1, n + 1):
                cost = 0
                # This factory takes robots i-k .. i-1 (the last k of the first i).
                for k in range(1, min(limit, i) + 1):
                    cost += abs(robot[i - k] - pos)
                    if dp[i - k] + cost < new[i]:
                        new[i] = dp[i - k] + cost
            dp = new
        return dp[n]
