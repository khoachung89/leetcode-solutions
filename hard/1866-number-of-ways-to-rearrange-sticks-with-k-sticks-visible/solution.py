class Solution:
    def rearrangeSticks(self, n: int, k: int) -> int:
        MOD = 10**9 + 7
        # dp[j] = ways to arrange the first i sticks (i grows) with j visible
        dp = [0] * (k + 1)
        dp[0] = 1
        for i in range(1, n + 1):
            # go right to left so dp[j - 1] still holds the value for i - 1 sticks
            for j in range(min(i, k), 0, -1):
                # place the shortest stick: at the front it is visible (dp[j - 1]),
                # behind any of the other i - 1 sticks it is hidden ((i - 1) * dp[j])
                dp[j] = (dp[j - 1] + (i - 1) * dp[j]) % MOD
            dp[0] = 0
        return dp[k]
