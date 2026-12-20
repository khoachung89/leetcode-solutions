from typing import List


class Solution:
    def minCost(self, maxTime: int, edges: List[List[int]], passingFees: List[int]) -> int:
        n = len(passingFees)
        INF = float("inf")
        # dp[t][v] = cheapest fee total to stand at city v after exactly t minutes.
        dp = [[INF] * n for _ in range(maxTime + 1)]
        dp[0][0] = passingFees[0]
        for t in range(1, maxTime + 1):
            row = dp[t]
            for x, y, w in edges:
                if w > t:
                    continue
                prev = dp[t - w]
                # Roads are two-way: relax both directions.
                if prev[x] + passingFees[y] < row[y]:
                    row[y] = prev[x] + passingFees[y]
                if prev[y] + passingFees[x] < row[x]:
                    row[x] = prev[y] + passingFees[x]
        best = min(dp[t][n - 1] for t in range(maxTime + 1))
        return -1 if best == INF else best
