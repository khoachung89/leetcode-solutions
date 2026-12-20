class Solution:
    def longestPalindromeSubseq(self, s: str) -> int:
        n = len(s)
        # dp[j] = LPS length of s[i..j] for the current i (row i of the 2D table).
        dp = [0] * n
        for i in range(n - 1, -1, -1):
            dp[i] = 1
            prev = 0  # value of s[i+1..j-1] from the previous row
            for j in range(i + 1, n):
                old = dp[j]  # s[i+1..j]
                if s[i] == s[j]:
                    dp[j] = prev + 2
                else:
                    dp[j] = max(dp[j], dp[j - 1])
                prev = old
        return dp[n - 1]
