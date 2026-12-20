class Solution:
    def numDistinct(self, s: str, t: str) -> int:
        n = len(t)
        # dp[j] = number of ways to form t[:j] from the part of s read so far.
        dp = [0] * (n + 1)
        dp[0] = 1  # the empty prefix can always be formed, in exactly one way
        for c in s:
            # Right to left, so dp[j - 1] still holds the value before this character.
            for j in range(n, 0, -1):
                if t[j - 1] == c:
                    dp[j] += dp[j - 1]
        return dp[n]
