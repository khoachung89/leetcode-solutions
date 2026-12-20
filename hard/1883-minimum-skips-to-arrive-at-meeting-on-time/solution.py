from typing import List


class Solution:
    def minSkips(self, dist: List[int], speed: int, hoursBefore: int) -> int:
        # Work in "distance units": time * speed. Then every time is an integer
        # and a whole hour is a multiple of speed, so no floating point is needed.
        n = len(dist)
        INF = float("inf")
        dp = [0] + [INF] * n  # dp[j]: earliest arrival with j skips so far
        for i in range(n - 1):
            d = dist[i]
            for j in range(i + 1, -1, -1):  # descending: dp[j - 1] is still the old value
                wait = -(-(dp[j] + d) // speed) * speed if dp[j] < INF else INF  # rest until the next hour
                skip = dp[j - 1] + d if j > 0 else INF
                dp[j] = min(wait, skip)
        limit = hoursBefore * speed
        for j in range(n):
            if dp[j] + dist[-1] <= limit:  # no rest needed after the last road
                return j
        return -1
