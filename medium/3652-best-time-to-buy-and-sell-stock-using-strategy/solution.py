from typing import List


class Solution:
    def maxProfit(self, prices: List[int], strategy: List[int], k: int) -> int:
        n = len(prices)
        # pp: prefix sums of prices, ps: prefix sums of strategy[i] * prices[i]
        pp = [0] * (n + 1)
        ps = [0] * (n + 1)
        for i in range(n):
            pp[i + 1] = pp[i] + prices[i]
            ps[i + 1] = ps[i] + strategy[i] * prices[i]
        base = ps[n]
        half = k // 2
        best = 0  # gain of the best window; 0 means "do not modify"
        for l in range(n - k + 1):
            r = l + k
            gain = (pp[r] - pp[l + half]) - (ps[r] - ps[l])
            if gain > best:
                best = gain
        return base + best
