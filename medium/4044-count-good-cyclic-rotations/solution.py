from typing import List


class Solution:
    def countGoodRotations(self, nums: List[int]) -> int:
        n = len(nums)
        h = n // 2
        total = sum(nums)
        window = sum(nums[:h])  # first half of the rotation starting at r
        good = 0
        for r in range(n):
            if 2 * window > total:
                good += 1
            window += nums[(r + h) % n] - nums[r]
        return good
