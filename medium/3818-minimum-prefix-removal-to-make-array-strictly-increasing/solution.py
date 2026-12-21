from typing import List


class Solution:
    def minimumPrefixLength(self, nums: List[int]) -> int:
        i = len(nums) - 1
        # Walk left while the suffix stays strictly increasing.
        while i > 0 and nums[i - 1] < nums[i]:
            i -= 1
        return i
