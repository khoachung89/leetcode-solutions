from typing import List


class Solution:
    def missingMultiple(self, nums: List[int], k: int) -> int:
        seen = set(nums)
        m = k
        while m in seen:  # at most len(nums) + 1 steps
            m += k
        return m
