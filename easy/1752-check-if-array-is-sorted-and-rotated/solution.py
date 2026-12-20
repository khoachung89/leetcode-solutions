from typing import List


class Solution:
    def check(self, nums: List[int]) -> bool:
        n = len(nums)
        drops = sum(1 for i in range(n) if nums[i] > nums[(i + 1) % n])
        return drops <= 1
