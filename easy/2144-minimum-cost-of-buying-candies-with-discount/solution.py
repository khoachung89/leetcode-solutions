from typing import List


class Solution:
    def minimumCost(self, cost: List[int]) -> int:
        prices = sorted(cost, reverse=True)
        # In each group of three (most expensive first) the third one is free.
        return sum(p for i, p in enumerate(prices) if i % 3 != 2)
