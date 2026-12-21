from typing import List


class Solution:
    def maxNumberOfAlloys(self, n: int, k: int, budget: int, composition: List[List[int]],
                          stock: List[int], cost: List[int]) -> int:
        def affordable(comp: List[int], alloys: int) -> bool:
            spent = 0
            for need, have, price in zip(comp, stock, cost):
                lack = need * alloys - have
                if lack > 0:
                    spent += lack * price
                    if spent > budget:
                        return False
            return True

        best = 0
        hi_bound = min(stock) + budget  # every metal needs at least 1 unit per alloy
        for comp in composition:
            lo, hi = best, hi_bound  # only an answer above best matters
            while lo < hi:
                mid = (lo + hi + 1) // 2
                if affordable(comp, mid):
                    lo = mid
                else:
                    hi = mid - 1
            best = lo
        return best
