from typing import List


class Solution:
    def arrayPairSum(self, nums: List[int]) -> int:
        # After sorting, pair neighbours: each pair's minimum is the item at an even index.
        nums = sorted(nums)
        return sum(nums[0::2])
