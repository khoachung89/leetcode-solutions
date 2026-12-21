from typing import List


class Solution:
    def maxSpending(self, values: List[List[int]]) -> int:
        # Each shop sells from its cheapest end, and that order is already
        # cheapest first, so all items can be bought in globally ascending order.
        items = sorted(v for row in values for v in row)
        return sum(v * day for day, v in enumerate(items, start=1))
