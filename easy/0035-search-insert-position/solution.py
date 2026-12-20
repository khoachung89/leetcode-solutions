from typing import List


class Solution:
    def searchInsert(self, nums: List[int], target: int) -> int:
        # find the first index whose value is >= target (lower bound)
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid
        return lo
