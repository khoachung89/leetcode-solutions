from typing import List


class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        # Best cash balance after each of the four actions, in order:
        # first buy, first sell, second buy, second sell.
        buy1 = buy2 = -prices[0]
        sell1 = sell2 = 0
        for p in prices[1:]:
            buy1 = max(buy1, -p)  # first purchase at the cheapest price so far
            sell1 = max(sell1, buy1 + p)  # close the first trade today
            buy2 = max(buy2, sell1 - p)  # reinvest the first profit
            sell2 = max(sell2, buy2 + p)  # close the second trade today
        return sell2
