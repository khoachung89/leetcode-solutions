from typing import List


class Solution:
    def maxScore(self, a: List[int], b: List[int]) -> int:
        # dp[j] = best score using a[0..j-1] on indexes chosen so far
        NEG = float("-inf")
        dp = [0, NEG, NEG, NEG, NEG]
        for x in b:
            for j in range(4, 0, -1):  # backwards so x is used once
                if dp[j - 1] + a[j - 1] * x > dp[j]:
                    dp[j] = dp[j - 1] + a[j - 1] * x
        return dp[4]
