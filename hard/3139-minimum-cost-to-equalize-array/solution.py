from typing import List


class Solution:
    def minCostToEqualizeArray(self, nums: List[int], cost1: int, cost2: int) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        lo, hi, total = min(nums), max(nums), sum(nums)
        base = n * hi - total  # total increments needed to reach target hi
        if 2 * cost1 <= cost2 or n <= 2:
            return base * cost1 % MOD

        best = None
        for target in range(hi, 2 * hi + 1):
            need = base + n * (target - hi)  # all increments
            gap = target - lo                # increments of the smallest element
            rest = need - gap
            if gap <= rest:
                cost = (need // 2) * cost2 + (need % 2) * cost1
            else:
                cost = rest * cost2 + (gap - rest) * cost1
            if best is None or cost < best:
                best = cost
        return best % MOD
