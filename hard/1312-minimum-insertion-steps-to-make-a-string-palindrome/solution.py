class Solution:
    def minInsertions(self, s: str) -> int:
        # dp[j] (for the current i) = fewest insertions that make s[i..j] a palindrome.
        n = len(s)
        dp = [0] * n
        for i in range(n - 2, -1, -1):
            prev_diag = 0  # value of dp[i+1][j-1] from the row below
            for j in range(i + 1, n):
                below = dp[j]  # dp[i+1][j]
                if s[i] == s[j]:
                    dp[j] = prev_diag
                else:
                    dp[j] = 1 + min(below, dp[j - 1])  # dp[j-1] is already dp[i][j-1]
                prev_diag = below
        return dp[n - 1] if n else 0
