from typing import List


class Solution:
    def findSubarrays(self, nums: List[int]) -> bool:
        seen = set()  # sums of length-2 windows already met
        for i in range(1, len(nums)):
            s = nums[i - 1] + nums[i]
            if s in seen:
                return True
            seen.add(s)
        return False
