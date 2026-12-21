from typing import List


class Solution:
    def alternatingSum(self, nums: List[int]) -> int:
        total = 0
        for i, x in enumerate(nums):
            total += x if i % 2 == 0 else -x
        return total
