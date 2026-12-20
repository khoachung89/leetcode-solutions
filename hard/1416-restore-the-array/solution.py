class Solution:
    def numberOfArrays(self, s: str, k: int) -> int:
        MOD = 10**9 + 7
        n = len(s)
        dp = [0] * (n + 1)  # dp[i] = ways to split the suffix s[i:]
        dp[n] = 1
        for i in range(n - 1, -1, -1):
            if s[i] == "0":
                continue  # no number may start with a leading zero
            num = 0
            total = 0
            for j in range(i, n):
                num = num * 10 + (ord(s[j]) - 48)
                if num > k:
                    break  # longer pieces only grow
                total += dp[j + 1]
            dp[i] = total % MOD
        return dp[0]
