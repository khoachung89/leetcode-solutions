from typing import List


class Solution:
    def maximumSaleItems(self, items: List[List[int]], budget: int) -> int:
        max_f = max(f for f, _ in items)
        cnt = [0] * (max_f + 1)
        for f, _ in items:
            cnt[f] += 1
        cheapest = min(p for _, p in items)
        # 0/1 knapsack on "first copy" of each item: it is worth itself plus one free
        # copy of every other item whose factor is a multiple of this factor
        dp = [0] * (budget + 1)  # dp[c]: best value of first copies costing at most c
        for f, p in items:
            gain = sum(cnt[x] for x in range(f, max_f + 1, f))  # 1 + bonus (cnt includes itself)
            for c in range(budget, p - 1, -1):
                if dp[c - p] + gain > dp[c]:
                    dp[c] = dp[c - p] + gain
        # every other copy is worth exactly 1, so spend the rest on the cheapest item
        return max(dp[c] + (budget - c) // cheapest for c in range(budget + 1))
