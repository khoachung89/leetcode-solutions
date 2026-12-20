from typing import List


class Solution:
    def minPatches(self, nums: List[int], n: int) -> int:
        miss = 1  # every sum in [1, miss) is already reachable
        i = patches = 0
        while miss <= n:
            if i < len(nums) and nums[i] <= miss:
                miss += nums[i]  # extends reach to [1, miss + nums[i])
                i += 1
            else:
                miss += miss  # patch with miss itself: doubles the reach
                patches += 1
        return patches
