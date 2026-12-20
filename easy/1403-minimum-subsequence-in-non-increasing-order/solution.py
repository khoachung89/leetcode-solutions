from typing import List


class Solution:
    def minSubsequence(self, nums: List[int]) -> List[int]:
        total = sum(nums)
        taken = 0
        result = []
        for x in sorted(nums, reverse=True):
            result.append(x)
            taken += x
            if taken > total - taken:
                break
        return result
