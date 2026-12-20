from typing import List


class Solution:
    def getSumAbsoluteDifferences(self, nums: List[int]) -> List[int]:
        n = len(nums)
        total = sum(nums)
        left = 0  # sum of nums[0..i-1]
        res = []
        for i, x in enumerate(nums):
            right = total - left - x  # sum of nums[i+1..n-1]
            res.append(x * i - left + right - x * (n - 1 - i))
            left += x
        return res
