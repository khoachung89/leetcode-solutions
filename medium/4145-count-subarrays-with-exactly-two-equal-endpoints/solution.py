from typing import List


class Solution:
    def countSubarrays(self, nums: List[int]) -> int:
        # A valid subarray runs from one occurrence of a value to the very next
        # occurrence of the same value, so each value with c occurrences gives c - 1.
        return len(nums) - len(set(nums))
