from typing import List


class Solution:
    def minCost(self, nums: List[int], cost: List[int]) -> int:
        # The cost as a function of the target is convex and piecewise linear;
        # its minimum is at a weighted median of nums with weights cost.
        pairs = sorted(zip(nums, cost))
        total = sum(cost)
        acc = 0
        target = pairs[-1][0]
        for value, c in pairs:
            acc += c
            if 2 * acc >= total:
                target = value
                break
        return sum(abs(x - target) * c for x, c in pairs)
