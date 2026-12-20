from typing import List


class Solution:
    def getDescentPeriods(self, prices: List[int]) -> int:
        total = 0
        run = 0  # length of the smooth descent ending at the current day
        for i, p in enumerate(prices):
            run = run + 1 if i > 0 and prices[i - 1] - p == 1 else 1
            total += run  # one new period for each start inside the current run
        return total
