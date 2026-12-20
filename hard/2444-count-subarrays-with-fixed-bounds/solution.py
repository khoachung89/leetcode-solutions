from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], minK: int, maxK: int) -> int:
        bad = last_min = last_max = -1
        count = 0
        for i, x in enumerate(nums):
            if x < minK or x > maxK:
                bad = i  # no valid subarray may contain this index
            if x == minK:
                last_min = i
            if x == maxK:
                last_max = i
            # Valid subarrays ending at i start after `bad` and at or before
            # both the latest minK and the latest maxK.
            count += max(0, min(last_min, last_max) - bad)
        return count
