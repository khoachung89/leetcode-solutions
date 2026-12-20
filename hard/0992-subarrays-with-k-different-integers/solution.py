from typing import List


class Solution:
    def subarraysWithKDistinct(self, nums: List[int], k: int) -> int:
        # exactly(k) = atMost(k) - atMost(k - 1)
        return self._at_most(nums, k) - self._at_most(nums, k - 1)

    def _at_most(self, nums: List[int], k: int) -> int:
        """Number of subarrays with at most k distinct values."""
        count = {}
        left = 0
        total = 0
        for right, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            while len(count) > k:  # shrink until the window is valid again
                y = nums[left]
                count[y] -= 1
                if count[y] == 0:
                    del count[y]
                left += 1
            total += right - left + 1  # every start in [left, right] works for this end
        return total
