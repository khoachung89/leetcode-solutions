from typing import List


class Solution:
    def profitableSchemes(self, n: int, minProfit: int, group: List[int], profit: List[int]) -> int:
        MOD = 10**9 + 7
        # dp[m][p]: number of crime subsets using exactly m members whose profit, capped at
        # minProfit, is p. Capping merges every "already profitable enough" state into one column.
        dp = [[0] * (minProfit + 1) for _ in range(n + 1)]
        dp[0][0] = 1
        for g, gain in zip(group, profit):
            # 0/1 knapsack: walk members downwards so each crime is used at most once.
            for m in range(n, g - 1, -1):
                row, src = dp[m], dp[m - g]
                for p in range(minProfit, -1, -1):
                    if src[p]:
                        q = min(minProfit, p + gain)
                        row[q] = (row[q] + src[p]) % MOD
        return sum(dp[m][minProfit] for m in range(n + 1)) % MOD
