from typing import List


class Solution:
    def getMinDistance(self, nums: List[int], target: int, start: int) -> int:
        # Walk outwards from start: the first match found is the closest.
        n = len(nums)
        for d in range(n):
            if (start - d >= 0 and nums[start - d] == target) or (
                start + d < n and nums[start + d] == target
            ):
                return d
        return -1
