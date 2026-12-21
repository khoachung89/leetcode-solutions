from typing import List


class Solution:
    def maxTotalValue(self, nums: List[int], k: int) -> int:
        # The whole array has the largest possible max - min, and it may be chosen k times.
        return k * (max(nums) - min(nums))
