from typing import List


class Solution:
    def waysToSplitArray(self, nums: List[int]) -> int:
        total = sum(nums)
        left = 0
        ways = 0
        # The left part must keep at least one element on the right.
        for i in range(len(nums) - 1):
            left += nums[i]
            if left >= total - left:
                ways += 1
        return ways
