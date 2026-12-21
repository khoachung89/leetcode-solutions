from typing import List


class Solution:
    def scoreDifference(self, nums: List[int]) -> int:
        first_active = True
        diff = 0
        for i, x in enumerate(nums):
            if x % 2 == 1:
                first_active = not first_active
            if i % 6 == 5:
                first_active = not first_active
            diff += x if first_active else -x
        return diff
