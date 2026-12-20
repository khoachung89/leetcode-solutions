from typing import List


class Solution:
    def maxCoins(self, nums: List[int]) -> int:
        vals = [1] + nums + [1]  # virtual balloons of value 1 at both ends
        m = len(vals)
        # dp[l][r] = best coins from bursting every balloon strictly between l and r
        dp = [[0] * m for _ in range(m)]
        for gap in range(2, m):  # distance r - l
            for l in range(0, m - gap):
                r = l + gap
                best = 0
                for k in range(l + 1, r):  # k is the LAST balloon burst inside (l, r)
                    coins = dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r]
                    if coins > best:
                        best = coins
                dp[l][r] = best
        return dp[0][m - 1]
