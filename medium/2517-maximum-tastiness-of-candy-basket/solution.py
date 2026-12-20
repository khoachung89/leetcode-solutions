from typing import List


class Solution:
    def maximumTastiness(self, price: List[int], k: int) -> int:
        price = sorted(price)

        def can(gap: int) -> bool:
            # Greedily pick the cheapest candy, then the next one at least `gap` more expensive.
            count, last = 1, price[0]
            for p in price[1:]:
                if p - last >= gap:
                    count += 1
                    last = p
                    if count >= k:
                        return True
            return count >= k

        lo, hi = 0, (price[-1] - price[0]) // (k - 1)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if can(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
