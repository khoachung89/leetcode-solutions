from typing import List


class Solution:
    def minDeletions(self, nums: List[int]) -> int:
        # x XOR y != 0 exactly when x != y, so we keep one element of every
        # run of equal neighbours and delete the rest.
        deletions = 0
        for i in range(1, len(nums)):
            if nums[i] == nums[i - 1]:
                deletions += 1
        return deletions
