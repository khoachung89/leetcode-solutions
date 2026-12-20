from typing import List


class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        lowest = prices[0]  # cheapest buying price seen so far
        best = 0  # doing nothing earns 0
        for price in prices:
            lowest = min(lowest, price)
            best = max(best, price - lowest)  # sell today, bought at the cheapest earlier day
        return best
