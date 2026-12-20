from typing import List


class Solution:
    def findPeakElement(self, nums: List[int]) -> int:
        lo, hi = 0, len(nums) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < nums[mid + 1]:
                lo = mid + 1  # going uphill: a peak exists to the right
            else:
                hi = mid  # going downhill: mid or something left of it is a peak
        return lo
