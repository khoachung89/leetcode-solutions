class Solution:
    def numberOfWays(self, n: int, x: int) -> int:
        MOD = 10**9 + 7
        # dp[s] = number of sets of distinct bases used so far whose powers sum to s
        dp = [0] * (n + 1)
        dp[0] = 1
        b = 1
        while b**x <= n:
            p = b**x
            for s in range(n, p - 1, -1):  # descending: each base at most once
                dp[s] = (dp[s] + dp[s - p]) % MOD
            b += 1
        return dp[n]
