from typing import List


class Solution:
    def canChoose(self, groups: List[List[int]], nums: List[int]) -> bool:
        pos = 0
        for g in groups:
            k = len(g)
            # find the earliest place at or after pos where g matches
            while pos + k <= len(nums) and nums[pos:pos + k] != g:
                pos += 1
            if pos + k > len(nums):
                return False
            pos += k  # the next group must start after this one
        return True
