from typing import List


class Solution:
    def maximumSaleItems(self, items: List[List[int]], budget: int) -> int:
        max_f = max(f for f, _ in items)
        cnt = [0] * (max_f + 1)
        for f, _ in items:
            cnt[f] += 1
        m = min(p for _, p in items)  # a plain copy (worth 1) is best bought at this price
        # copies of item i are "double" (worth 2) for the first d_i of them, where d_i counts
        # the other items whose factor is a multiple of factor_i. A double costing >= 2m is
        # never better than two plain copies, so keep only the cheaper ones.
        groups = []
        for f, p in items:
            d = sum(cnt[x] for x in range(f, max_f + 1, f)) - 1
            if d > 0 and p < 2 * m:
                groups.append((p, d))
        groups.sort()
        # take the cheapest doubles while they fit
        rem, doubles, all_taken = budget, 0, True
        for p, d in groups:
            t = min(d, rem // p)
            doubles += t
            rem -= t * p
            if t < d:
                all_taken = False
                break
        if all_taken:
            return 2 * doubles + rem // m  # every useful double bought: fill up with plain copies
        # the budget ran out inside the doubles: at most one plain copy still fits
        return 2 * doubles + (1 if rem >= m else 0)
