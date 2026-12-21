class Solution:
    def minDays(self, n: int) -> int:
        # A streak of k days earns k(k+1)/2 points. Charge every streak k + 1 days
        # (its days plus the skip after it); the last streak needs no skip, so dp[0] = -1.
        INF = 1 << 30
        dp = [INF] * (n + 1)
        dp[0] = -1
        k = 1
        while k * (k + 1) // 2 <= n:
            t = k * (k + 1) // 2
            c = k + 1
            # Unbounded knapsack, processed in blocks of length t: block [b, b+t) only reads
            # the previous block, which is already final for this streak length.
            for b in range(t, n + 1, t):
                e = min(b + t, n + 1)
                dp[b:e] = map(min, dp[b:e], [x + c for x in dp[b - t:e - t]])
            k += 1
        return dp[n]
