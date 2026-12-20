class Solution:
    def minimumDeleteSum(self, s1: str, s2: str) -> int:
        n = len(s2)
        # dp[j]: cheapest cost to make the current prefix of s1 and s2[:j] equal
        dp = [0] * (n + 1)
        for j in range(1, n + 1):
            dp[j] = dp[j - 1] + ord(s2[j - 1])  # empty s1 prefix: delete all of s2[:j]
        for a in s1:
            ca = ord(a)
            diag = dp[0]  # old dp[j - 1] (row above, column to the left)
            dp[0] += ca  # empty s2 prefix: delete all of this s1 prefix
            for j in range(1, n + 1):
                up = dp[j]
                if a == s2[j - 1]:
                    dp[j] = diag  # keep the matching pair for free
                else:
                    dp[j] = min(up + ca, dp[j - 1] + ord(s2[j - 1]))
                diag = up
        return dp[n]
