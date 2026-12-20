from typing import List


class Solution:
    def maxValueOfCoins(self, piles: List[List[int]], k: int) -> int:
        # dp[j] = best total using exactly j coins from the piles seen so far
        neg = float("-inf")
        dp = [0] + [neg] * k
        for pile in piles:
            new = dp[:]
            for j in range(1, k + 1):
                taken = 0
                for t in range(1, min(len(pile), j) + 1):
                    taken += pile[t - 1]  # prefix sum of the top t coins
                    if dp[j - t] != neg and dp[j - t] + taken > new[j]:
                        new[j] = dp[j - t] + taken
            dp = new
        return dp[k]
