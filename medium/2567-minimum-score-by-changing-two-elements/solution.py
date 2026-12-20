from typing import List


class Solution:
    def minimizeSum(self, nums: List[int]) -> int:
        a = sorted(nums)
        # Changing two values = dropping two of the extremes (they can copy a kept value).
        # Drop both largest, both smallest, or one of each.
        return min(a[-3] - a[0], a[-1] - a[2], a[-2] - a[1])
