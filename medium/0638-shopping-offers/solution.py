from typing import Dict, List, Tuple


class Solution:
    def shoppingOffers(self, price: List[int], special: List[List[int]], needs: List[int]) -> int:
        n = len(price)
        # Keep only offers that are cheaper than buying the same items one by one.
        offers = [o for o in special if o[n] < sum(o[i] * price[i] for i in range(n))]
        memo: Dict[Tuple[int, ...], int] = {}

        def best(need: Tuple[int, ...]) -> int:
            if need in memo:
                return memo[need]
            cost = sum(need[i] * price[i] for i in range(n))  # buy everything at list price
            for o in offers:
                rest = tuple(need[i] - o[i] for i in range(n))
                if min(rest) >= 0:  # the offer must not overshoot any item
                    cost = min(cost, o[n] + best(rest))
            memo[need] = cost
            return cost

        return best(tuple(needs))
