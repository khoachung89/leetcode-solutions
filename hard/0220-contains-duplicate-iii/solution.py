from typing import List


class Solution:
    def containsNearbyAlmostDuplicate(self, nums: List[int], indexDiff: int, valueDiff: int) -> bool:
        width = valueDiff + 1  # two values in the same bucket differ by at most valueDiff
        buckets = {}  # bucket id -> the one value of the window that falls in it
        for i, x in enumerate(nums):
            b = x // width  # floor division, also correct for negative x
            if b in buckets:
                return True
            if b - 1 in buckets and x - buckets[b - 1] <= valueDiff:
                return True
            if b + 1 in buckets and buckets[b + 1] - x <= valueDiff:
                return True
            buckets[b] = x
            if i >= indexDiff:  # keep only the last indexDiff values in the window
                del buckets[nums[i - indexDiff] // width]
        return False
