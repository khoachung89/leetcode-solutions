from typing import List


class Solution:
    def longestSubsequence(self, nums: List[int]) -> int:
        total = 0
        for x in nums:
            total ^= x
        if total != 0:
            return len(nums)  # the whole array already works
        if all(x == 0 for x in nums):
            return 0  # every subsequence XORs to 0
        return len(nums) - 1  # drop one non-zero element
