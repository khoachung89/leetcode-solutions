from typing import List


class Solution:
    def findIndices(self, nums: List[int], indexDifference: int, valueDifference: int) -> List[int]:
        lo = hi = 0  # indexes of the smallest and largest value among nums[0..j - indexDifference]
        for j in range(indexDifference, len(nums)):
            i = j - indexDifference
            if nums[i] < nums[lo]:
                lo = i
            if nums[i] > nums[hi]:
                hi = i
            if nums[j] - nums[lo] >= valueDifference:
                return [lo, j]
            if nums[hi] - nums[j] >= valueDifference:
                return [hi, j]
        return [-1, -1]
