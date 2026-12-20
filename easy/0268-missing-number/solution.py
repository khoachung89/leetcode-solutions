from typing import List


class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        # XOR every index 0..n and every value: all present numbers cancel out.
        missing = len(nums)
        for i, x in enumerate(nums):
            missing ^= i ^ x
        return missing
