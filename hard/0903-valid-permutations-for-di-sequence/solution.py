class Solution:
    def numPermsDISequence(self, s: str) -> int:
        MOD = 10**9 + 7
        n = len(s)
        # dp[j]: ways to place the first i+1 values so that the last one is
        # the j-th smallest (0-based) among them
        dp = [1]
        for i in range(1, n + 1):
            prefix = [0] * (i + 1)  # prefix[j] = dp[0] + ... + dp[j-1]
            for j in range(i):
                prefix[j + 1] = (prefix[j] + dp[j]) % MOD
            new = [0] * (i + 1)
            for j in range(i + 1):
                if s[i - 1] == "I":
                    new[j] = prefix[j]  # previous rank was below j
                else:
                    new[j] = (prefix[i] - prefix[j]) % MOD  # previous rank was j or above
            dp = new
        return sum(dp) % MOD
