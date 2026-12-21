from typing import List


class Solution:
    def maximumMedianSum(self, nums: List[int]) -> int:
        nums = sorted(nums)
        n = len(nums)
        # each triple: one of the smallest leftovers + the two largest; keep the second largest
        return sum(nums[i] for i in range(n - 2, n // 3 - 1, -2))
