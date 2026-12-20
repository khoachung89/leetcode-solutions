from typing import List


class Solution:
    def minSwaps(self, nums: List[int]) -> int:
        n = len(nums)
        k = sum(nums)  # the final block of ones has exactly k cells
        if k == 0:
            return 0
        ones = sum(nums[:k])  # ones inside the window starting at index 0
        best = ones
        for start in range(1, n):
            # Slide the circular window [start, start + k) by one cell.
            ones += nums[(start + k - 1) % n] - nums[start - 1]
            best = max(best, ones)
        return k - best
