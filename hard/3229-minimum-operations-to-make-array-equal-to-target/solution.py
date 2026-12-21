from typing import List


class Solution:
    def minimumOperations(self, nums: List[int], target: List[int]) -> int:
        res = prev = 0
        for a, b in zip(nums, target):
            d = b - a
            if d * prev > 0:
                # same direction as before: the earlier operations extend, pay only the rise
                res += max(0, abs(d) - abs(prev))
            else:
                res += abs(d)
            prev = d
        return res
