from typing import List


class Solution:
    def sortEvenOdd(self, nums: List[int]) -> List[int]:
        result = nums[:]
        result[0::2] = sorted(nums[0::2])                # even indices: ascending
        result[1::2] = sorted(nums[1::2], reverse=True)  # odd indices: descending
        return result
