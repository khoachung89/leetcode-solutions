from typing import List


class Solution:
    def findTheArrayConcVal(self, nums: List[int]) -> int:
        total = 0
        i, j = 0, len(nums) - 1
        while i < j:
            total += int(str(nums[i]) + str(nums[j]))  # concatenate first and last
            i += 1
            j -= 1
        if i == j:
            total += nums[i]  # the middle element stands alone
        return total
