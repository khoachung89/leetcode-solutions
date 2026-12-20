class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        m, n = len(s), len(p)
        # dp[i][j]: does the suffix s[i:] match the suffix p[j:]?
        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[m][n] = True  # empty string matches empty pattern
        for i in range(m, -1, -1):
            for j in range(n - 1, -1, -1):
                first = i < m and p[j] in (s[i], ".")
                if j + 1 < n and p[j + 1] == "*":
                    # Skip "x*" entirely, or use it to eat one character and stay on it.
                    dp[i][j] = dp[i][j + 2] or (first and dp[i + 1][j])
                else:
                    dp[i][j] = first and dp[i + 1][j + 1]
        return dp[0][0]
