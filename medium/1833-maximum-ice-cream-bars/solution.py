from typing import List


class Solution:
    def maxIceCream(self, costs: List[int], coins: int) -> int:
        top = max(costs)
        count = [0] * (top + 1)
        for c in costs:
            count[c] += 1
        bought = 0
        for price in range(1, top + 1):  # cheapest first (counting sort)
            if count[price] == 0:
                continue
            if price > coins:
                break
            take = min(count[price], coins // price)
            bought += take
            coins -= take * price
        return bought
