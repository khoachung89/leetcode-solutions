from typing import List


class Solution:
    def firstMissingPositive(self, nums: List[int]) -> int:
        n = len(nums)
        # Put every value v in 1..n at index v - 1 (cyclic placement).
        for i in range(n):
            while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
                j = nums[i] - 1
                nums[i], nums[j] = nums[j], nums[i]
        # The first index whose value is wrong tells us the missing number.
        for i in range(n):
            if nums[i] != i + 1:
                return i + 1
        return n + 1
