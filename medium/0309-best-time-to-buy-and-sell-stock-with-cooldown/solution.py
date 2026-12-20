from typing import List


class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        # Best profit at the end of the current day, by the state we end the day in:
        hold = -prices[0]  # holding a share
        sold = 0  # just sold today (tomorrow is a cooldown)
        rest = 0  # no share and free to buy tomorrow
        for p in prices:
            prev_sold = sold
            sold = hold + p
            hold = max(hold, rest - p)  # buy only from a free (rest) state
            rest = max(rest, prev_sold)
        return max(sold, rest)
