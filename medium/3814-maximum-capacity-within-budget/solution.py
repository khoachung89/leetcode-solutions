from bisect import bisect_left
from typing import List


class Solution:
    def maxCapacity(self, costs: List[int], capacity: List[int], budget: int) -> int:
        items = sorted(zip(costs, capacity))
        sorted_costs = [c for c, _ in items]
        prefix_best = []  # prefix_best[k] = max capacity among items[0..k]
        best = 0
        for i, (c, cap) in enumerate(items):
            if c >= budget:
                break  # this machine and all later ones are too expensive even alone
            best = max(best, cap)
            # partners are earlier items with cost < budget - c
            j = bisect_left(sorted_costs, budget - c, 0, i)
            if j > 0:
                best = max(best, cap + prefix_best[j - 1])
            prefix_best.append(max(prefix_best[-1], cap) if prefix_best else cap)
        return best
