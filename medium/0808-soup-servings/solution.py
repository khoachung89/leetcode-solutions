class Solution:
    def soupServings(self, n: int) -> float:
        if n >= 4800:
            return 1.0  # the answer is within 1e-5 of 1 from here on
        m = (n + 24) // 25  # work in units of 25 ml
        ops = ((4, 0), (3, 1), (2, 2), (1, 3))
        # dp[a][b]: wanted probability with a units of A and b units of B left
        dp = [[0.0] * (m + 1) for _ in range(m + 1)]
        for a in range(m + 1):
            for b in range(m + 1):
                if a == 0 and b == 0:
                    dp[a][b] = 0.5
                elif a == 0:
                    dp[a][b] = 1.0
                elif b == 0:
                    dp[a][b] = 0.0
                else:
                    dp[a][b] = 0.25 * sum(dp[max(0, a - x)][max(0, b - y)] for x, y in ops)
        return dp[m][m]
