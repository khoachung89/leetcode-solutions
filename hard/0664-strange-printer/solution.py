class Solution:
    def strangePrinter(self, s: str) -> int:
        # Runs of equal letters always print together, so collapse them first.
        t = []
        for ch in s:
            if not t or t[-1] != ch:
                t.append(ch)
        n = len(t)
        # dp[i][j] = fewest turns to print t[i..j].
        dp = [[0] * n for _ in range(n)]
        for i in range(n - 1, -1, -1):
            dp[i][i] = 1
            for j in range(i + 1, n):
                # Default: print t[j] on its own turn.
                best = dp[i][j - 1] + 1
                # Or let t[j] ride on the turn that prints an earlier equal letter t[k]:
                # that turn covers k..j, and t[k+1..j-1] is printed on top of it.
                for k in range(i, j):
                    if t[k] == t[j]:
                        inner = dp[k + 1][j - 1] if k + 1 <= j - 1 else 0
                        best = min(best, dp[i][k] + inner)
                dp[i][j] = best
        return dp[0][n - 1]
