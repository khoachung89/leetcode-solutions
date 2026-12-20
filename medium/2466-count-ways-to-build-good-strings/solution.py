class Solution:
    def countGoodStrings(self, low: int, high: int, zero: int, one: int) -> int:
        MOD = 10**9 + 7
        # dp[L]: number of strings of length exactly L. The last block is either
        # `zero` zeros or `one` ones, so dp[L] = dp[L - zero] + dp[L - one].
        dp = [0] * (high + 1)
        dp[0] = 1
        total = 0
        for length in range(1, high + 1):
            ways = 0
            if length >= zero:
                ways += dp[length - zero]
            if length >= one:
                ways += dp[length - one]
            dp[length] = ways % MOD
            if length >= low:
                total = (total + dp[length]) % MOD
        return total
