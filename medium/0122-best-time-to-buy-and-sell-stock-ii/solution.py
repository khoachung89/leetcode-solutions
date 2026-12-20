from typing import List


class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        profit = 0
        for i in range(1, len(prices)):
            # Collect every day-to-day rise; any longer trade is a sum of such rises.
            if prices[i] > prices[i - 1]:
                profit += prices[i] - prices[i - 1]
        return profit
