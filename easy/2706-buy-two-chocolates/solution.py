from typing import List


class Solution:
    def buyChoco(self, prices: List[int], money: int) -> int:
        # Track the two cheapest prices in one pass.
        first = second = float("inf")
        for p in prices:
            if p < first:
                first, second = p, first
            elif p < second:
                second = p
        cost = first + second
        return money - cost if cost <= money else money
