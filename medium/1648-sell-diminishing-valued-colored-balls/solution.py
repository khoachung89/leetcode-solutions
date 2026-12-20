from typing import List


class Solution:
    def maxProfit(self, inventory: List[int], orders: int) -> int:
        MOD = 10**9 + 7

        def sold_above(t: int) -> int:
            # balls sold if every color is sold down to value t (t itself not sold)
            return sum(x - t for x in inventory if x > t)

        # smallest threshold t whose sales above t do not exceed orders
        lo, hi = 0, max(inventory)
        while lo < hi:
            mid = (lo + hi) // 2
            if sold_above(mid) <= orders:
                hi = mid
            else:
                lo = mid + 1
        t = lo

        profit = 0
        sold = 0
        for x in inventory:
            if x > t:
                # values t+1 .. x
                profit += (x + t + 1) * (x - t) // 2
                sold += x - t
        profit += (orders - sold) * t  # remaining balls are each worth t
        return profit % MOD
