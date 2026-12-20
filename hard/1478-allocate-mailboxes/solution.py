from typing import List


class Solution:
    def minDistance(self, houses: List[int], k: int) -> int:
        h = sorted(houses)
        n = len(h)
        # cost[i][j]: one mailbox at the median of h[i..j]; peel the outer pair each time
        cost = [[0] * n for _ in range(n)]
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                cost[i][j] = (cost[i + 1][j - 1] if i + 1 <= j - 1 else 0) + h[j] - h[i]
        INF = float("inf")
        # dp[m][i]: best total for the first i houses using m mailboxes
        dp = [[INF] * (n + 1) for _ in range(k + 1)]
        dp[0][0] = 0
        for m in range(1, k + 1):
            for i in range(1, n + 1):
                for s in range(m - 1, i):  # last group is h[s..i-1]
                    if dp[m - 1][s] < INF:
                        dp[m][i] = min(dp[m][i], dp[m - 1][s] + cost[s][i - 1])
        return dp[k][n]
