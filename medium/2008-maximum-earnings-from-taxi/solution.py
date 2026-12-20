from typing import List


class Solution:
    def maxTaxiEarnings(self, n: int, rides: List[List[int]]) -> int:
        ending = [[] for _ in range(n + 1)]  # rides grouped by drop-off point
        for start, end, tip in rides:
            ending[end].append((start, end - start + tip))
        dp = [0] * (n + 1)  # dp[p] = best earnings once the taxi has reached point p
        for p in range(1, n + 1):
            best = dp[p - 1]  # drive past p without dropping anyone
            for start, gain in ending[p]:
                if dp[start] + gain > best:
                    best = dp[start] + gain
            dp[p] = best
        return dp[n]
