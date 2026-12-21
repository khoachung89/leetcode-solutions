from typing import List


class Solution:
    def transformArray(self, nums: List[int]) -> List[int]:
        evens = sum(1 for x in nums if x % 2 == 0)
        return [0] * evens + [1] * (len(nums) - evens)
