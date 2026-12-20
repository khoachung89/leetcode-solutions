from typing import List


class Solution:
    def findMaxK(self, nums: List[int]) -> int:
        seen = set(nums)
        best = -1
        for x in nums:
            if x > best and -x in seen:
                best = x
        return best
