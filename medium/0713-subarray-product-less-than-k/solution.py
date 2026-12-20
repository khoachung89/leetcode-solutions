from typing import List


class Solution:
    def numSubarrayProductLessThanK(self, nums: List[int], k: int) -> int:
        if k <= 1:
            return 0  # every product is at least 1, so nothing is below k
        prod, left, count = 1, 0, 0
        for right, x in enumerate(nums):
            prod *= x
            while prod >= k:  # shrink until the window's product fits again
                prod //= nums[left]
                left += 1
            count += right - left + 1  # every subarray ending at right and starting in [left, right]
        return count
