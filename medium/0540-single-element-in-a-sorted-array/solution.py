from typing import List


class Solution:
    def singleNonDuplicate(self, nums: List[int]) -> int:
        # Search over even indices only. Before the single element every pair
        # starts at an even index (nums[i] == nums[i + 1]); from it on, that breaks.
        lo, hi = 0, len(nums) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if mid % 2 == 1:
                mid -= 1
            if nums[mid] == nums[mid + 1]:
                lo = mid + 2  # pairs still intact: the single one is further right
            else:
                hi = mid  # pairing already broken: answer is at mid or left of it
        return nums[lo]
