from typing import List


class Solution:
    def paintWalls(self, cost: List[int], time: List[int]) -> int:
        n = len(cost)
        INF = float("inf")
        # dp[j]: least cost for paid walls that "cover" j walls (each paid wall covers itself + time[i] free ones)
        dp = [0] + [INF] * n
        for c, t in zip(cost, time):
            for j in range(n, 0, -1):
                prev = dp[max(0, j - t - 1)]
                if prev + c < dp[j]:
                    dp[j] = prev + c
        return dp[n]
