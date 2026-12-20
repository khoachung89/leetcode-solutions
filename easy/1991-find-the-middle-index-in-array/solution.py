from typing import List


class Solution:
    def findMiddleIndex(self, nums: List[int]) -> int:
        total = sum(nums)
        left = 0
        for i, x in enumerate(nums):
            if left == total - left - x:  # left sum equals right sum
                return i
            left += x
        return -1
