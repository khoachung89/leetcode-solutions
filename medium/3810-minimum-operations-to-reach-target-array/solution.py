from typing import List


class Solution:
    def minOperations(self, nums: List[int], target: List[int]) -> int:
        # One operation per distinct starting value that sits on a wrong position.
        return len({a for a, b in zip(nums, target) if a != b})
