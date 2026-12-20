class Solution:
    def numOfArrays(self, n: int, m: int, k: int) -> int:
        MOD = 10**9 + 7
        if k == 0 or k > m:
            return 0
        # dp[j][c]: arrays of the current length whose maximum is j and cost is c
        dp = [[0] * (k + 1) for _ in range(m + 1)]
        for j in range(1, m + 1):
            dp[j][1] = 1
        for _ in range(2, n + 1):
            new = [[0] * (k + 1) for _ in range(m + 1)]
            for c in range(1, k + 1):
                prefix = 0  # sum of dp[j'][c - 1] for j' < j
                for j in range(1, m + 1):
                    # next value <= j keeps max and cost; a new max j raises cost by one
                    new[j][c] = (dp[j][c] * j + prefix) % MOD
                    prefix = (prefix + dp[j][c - 1]) % MOD
            dp = new
        return sum(dp[j][k] for j in range(1, m + 1)) % MOD
