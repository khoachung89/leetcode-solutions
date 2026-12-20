from typing import List


class Solution:
    def findNonMinOrMax(self, nums: List[int]) -> int:
        if len(nums) < 3:
            return -1
        # Values are distinct: the median of any three is neither the global min nor max.
        return sorted(nums[:3])[1]
