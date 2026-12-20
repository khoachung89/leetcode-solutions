from typing import List


class Solution:
    def connectTwoGroups(self, cost: List[List[int]]) -> int:
        m, n = len(cost), len(cost[0])
        full = 1 << n
        INF = float("inf")
        # cheapest edge into each point of the second group
        min_col = [min(cost[i][j] for i in range(m)) for j in range(n)]
        # dp[mask]: min cost after the rows processed so far, each joined to exactly
        # one column, where mask is the set of columns they reached
        dp = [INF] * full
        dp[0] = 0
        for i in range(m):
            nxt = [INF] * full
            for mask in range(full):
                if dp[mask] == INF:
                    continue
                for j in range(n):
                    nm = mask | (1 << j)
                    val = dp[mask] + cost[i][j]
                    if val < nxt[nm]:
                        nxt[nm] = val
            dp = nxt
        best = INF
        for mask in range(full):
            if dp[mask] == INF:
                continue
            # columns no row reached are joined to their cheapest row
            extra = sum(min_col[j] for j in range(n) if not mask >> j & 1)
            best = min(best, dp[mask] + extra)
        return best
