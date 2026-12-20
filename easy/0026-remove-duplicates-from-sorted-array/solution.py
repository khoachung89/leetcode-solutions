from typing import List


class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        k = 1  # nums[:k] holds the distinct values found so far
        for i in range(1, len(nums)):
            if nums[i] != nums[k - 1]:
                nums[k] = nums[i]
                k += 1
        return k
