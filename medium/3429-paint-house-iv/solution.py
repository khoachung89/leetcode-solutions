from typing import List


class Solution:
    def minCost(self, n: int, cost: List[List[int]]) -> int:
        INF = float("inf")
        # dp[a][b]: cheapest cost so far with left house colour a and its mirror colour b.
        dp = [[0] * 3 for _ in range(3)]
        first = True
        for i in range(n // 2):
            j = n - 1 - i
            ndp = [[INF] * 3 for _ in range(3)]
            for a in range(3):
                for b in range(3):
                    if a == b:
                        continue  # mirrored houses differ
                    best = INF
                    if first:
                        best = 0
                    else:
                        for pa in range(3):
                            if pa == a:
                                continue  # neighbours on the left side differ
                            for pb in range(3):
                                if pb != b and dp[pa][pb] < best:
                                    best = dp[pa][pb]
                    ndp[a][b] = best + cost[i][a] + cost[j][b]
            dp = ndp
            first = False
        return min(min(row) for row in dp)
