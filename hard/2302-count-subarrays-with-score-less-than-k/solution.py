from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        total = 0  # sum of nums[left..right]
        left = 0
        count = 0
        for right, x in enumerate(nums):
            total += x
            # shrink until the window's score is below k
            while left <= right and total * (right - left + 1) >= k:
                total -= nums[left]
                left += 1
            # every subarray ending at right and starting in [left, right] qualifies
            count += right - left + 1
        return count
