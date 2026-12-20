class Solution:
    def numWays(self, steps: int, arrLen: int) -> int:
        MOD = 1_000_000_007
        # A pointer that walks right more than steps // 2 cannot come back to 0 in time.
        width = min(arrLen, steps // 2 + 1)
        dp = [0] * width  # dp[i] = ways to be at index i after the steps done so far
        dp[0] = 1
        for _ in range(steps):
            nxt = [0] * width
            for i in range(width):
                ways = dp[i]
                if i > 0:
                    ways += dp[i - 1]
                if i + 1 < width:
                    ways += dp[i + 1]
                nxt[i] = ways % MOD
            dp = nxt
        return dp[0]
