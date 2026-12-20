class Solution:
    def countPalindromicSubsequences(self, s: str) -> int:
        MOD = 10**9 + 7
        n = len(s)
        # nxt[i]: next index > i holding s[i]; prv[j]: previous index < j holding s[j]
        nxt, prv = [n] * n, [-1] * n
        last = {}
        for i in range(n):
            prv[i] = last.get(s[i], -1)
            last[s[i]] = i
        last = {}
        for i in range(n - 1, -1, -1):
            nxt[i] = last.get(s[i], n)
            last[s[i]] = i

        # dp[i][j]: distinct non-empty palindromic subsequences of s[i..j]
        dp = [[0] * n for _ in range(n)]
        for i in range(n - 1, -1, -1):
            dp[i][i] = 1
            for j in range(i + 1, n):
                if s[i] != s[j]:
                    val = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1]
                else:
                    inner = dp[i + 1][j - 1] if i + 1 <= j - 1 else 0
                    low, high = nxt[i], prv[j]
                    if low > high:      # no s[i] strictly inside
                        val = 2 * inner + 2
                    elif low == high:   # exactly one s[i] inside
                        val = 2 * inner + 1
                    else:               # two or more inside: remove the double count
                        val = 2 * inner - (dp[low + 1][high - 1] if low + 1 <= high - 1 else 0)
                dp[i][j] = val % MOD
        return dp[0][n - 1]
