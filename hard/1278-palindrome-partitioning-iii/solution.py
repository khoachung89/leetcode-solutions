class Solution:
    def palindromePartition(self, s: str, k: int) -> int:
        n = len(s)
        # cost[i][j] = letters to change so that s[i..j] reads the same both ways.
        cost = [[0] * n for _ in range(n)]
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                inner = cost[i + 1][j - 1] if length > 2 else 0
                cost[i][j] = inner + (s[i] != s[j])

        INF = float("inf")
        # dp[j] = fewest changes to cut the first j letters into the current number of parts.
        dp = [INF] * (n + 1)
        for j in range(1, n + 1):
            dp[j] = cost[0][j - 1]
        for parts in range(2, k + 1):
            nxt = [INF] * (n + 1)
            for j in range(parts, n + 1):
                # The last part is s[i..j-1]; the first i letters hold parts - 1 parts.
                for i in range(parts - 1, j):
                    cand = dp[i] + cost[i][j - 1]
                    if cand < nxt[j]:
                        nxt[j] = cand
            dp = nxt
        return dp[n]
