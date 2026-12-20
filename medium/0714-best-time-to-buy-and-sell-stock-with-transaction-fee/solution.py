from typing import List


class Solution:
    def maxProfit(self, prices: List[int], fee: int) -> int:
        cash = 0  # best profit so far while holding no share
        hold = -prices[0]  # best profit so far while holding one share
        for p in prices[1:]:
            cash = max(cash, hold + p - fee)  # rest, or sell today and pay the fee
            hold = max(hold, cash - p)  # rest, or buy today
        return cash
