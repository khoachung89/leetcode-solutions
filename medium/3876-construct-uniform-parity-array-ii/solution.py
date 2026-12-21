from typing import List


class Solution:
    def uniformArray(self, nums1: List[int]) -> bool:
        # All even: keep everything.
        # All even is impossible as soon as an odd value exists (the smallest odd value
        # has no smaller odd value to subtract), so we need all odd: every even value
        # must subtract a smaller odd value, i.e. the smallest odd value must be below
        # every even value, i.e. the overall minimum must be odd.
        if all(v % 2 == 0 for v in nums1):
            return True
        return min(nums1) % 2 == 1
