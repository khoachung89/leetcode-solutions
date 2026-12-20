from typing import List


class Solution:
    def maxProfit(self, k: int, prices: List[int]) -> int:
        n = len(prices)
        if n < 2 or k == 0:
            return 0
        # With at least n/2 trades allowed, the limit never binds:
        # take every price rise.
        if 2 * k >= n:
            return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, n))
        # buy[j] / sell[j]: best cash after the j-th buy / j-th sell (j = 1..k).
        buy = [-prices[0]] * (k + 1)
        sell = [0] * (k + 1)
        for p in prices[1:]:
            for j in range(1, k + 1):
                buy[j] = max(buy[j], sell[j - 1] - p)
                sell[j] = max(sell[j], buy[j] + p)
        return sell[k]
