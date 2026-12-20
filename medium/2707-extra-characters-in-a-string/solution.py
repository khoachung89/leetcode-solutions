from typing import List


class Solution:
    def minExtraChar(self, s: str, dictionary: List[str]) -> int:
        words = set(dictionary)
        n = len(s)
        # dp[i] = fewest extra characters in the suffix s[i:]
        dp = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            best = dp[i + 1] + 1  # s[i] is left over
            for j in range(i + 1, n + 1):
                if s[i:j] in words:
                    best = min(best, dp[j])
            dp[i] = best
        return dp[0]
