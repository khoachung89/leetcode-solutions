from typing import List


class Solution:
    def minTravelTime(self, l: int, n: int, k: int, position: List[int], time: List[int]) -> int:
        INF = float("inf")
        pre = [0] * (n + 1)  # pre[i] = time[0] + ... + time[i - 1]
        for i in range(n):
            pre[i + 1] = pre[i] + time[i]
        # dp[j][p][c]: last kept sign j, kept sign before it p (p = -1 stored as index n),
        # c signs removed so far; cost of the road up to position[j].
        dp = [[[INF] * (k + 1) for _ in range(n + 1)] for _ in range(n)]
        dp[0][n][0] = 0
        for j in range(n - 1):
            for p in list(range(j)) + [n]:
                row = dp[j][p]
                start = 0 if p == n else p + 1
                rate = pre[j + 1] - pre[start]  # time of sign j after the merges
                for c in range(k + 1):
                    cur = row[c]
                    if cur == INF:
                        continue
                    for q in range(j + 1, min(n, j + 2 + k - c)):
                        nc = c + q - j - 1
                        val = cur + (position[q] - position[j]) * rate
                        if val < dp[q][j][nc]:
                            dp[q][j][nc] = val
        return min(dp[n - 1][p][k] for p in range(n + 1))
