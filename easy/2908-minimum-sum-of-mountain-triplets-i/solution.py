from typing import List


class Solution:
    def minimumSum(self, nums: List[int]) -> int:
        n = len(nums)
        best = -1
        for j in range(1, n - 1):
            left = min(nums[:j])  # smallest value before the peak
            right = min(nums[j + 1:])  # smallest value after the peak
            if left < nums[j] and right < nums[j]:
                total = left + nums[j] + right
                if best == -1 or total < best:
                    best = total
        return best
